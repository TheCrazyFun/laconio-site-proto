export type LocaleCode = 'ru' | 'uk' | 'en';
export type CurrencyCode = 'LAKOIN' | 'UAH';

export interface LocaleOption {
  code: LocaleCode;
  shortLabel: string;
  nativeLabel: string;
  flagLabel: string;
}

export interface CurrencyOption {
  code: CurrencyCode;
  symbol: string;
  label: string;
}

export const LOCALES: LocaleOption[] = [
  { code: 'ru', shortLabel: 'RU', nativeLabel: 'Русский', flagLabel: 'RU' },
  { code: 'uk', shortLabel: 'UK', nativeLabel: 'Українська', flagLabel: 'UA' },
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English', flagLabel: 'EN' },
];

export const CURRENCIES: CurrencyOption[] = [
  { code: 'LAKOIN', symbol: 'Ł', label: 'Лакоины (Ł)' },
  { code: 'UAH', symbol: '₴', label: 'Гривна (₴)' },
];

export interface TranslationDictionary {
  nav: {
    store: string;
    server: string;
    community: string;
    catalog: string;
    subscriptions: string;
    kits: string;
    building: string;
    currency: string;
    wiki: string;
    mapLaconio: string;
    mapMissaria: string;
    rules: string;
    faq: string;
    discord: string;
    telegram: string;
    youtube: string;
    web3: string;
    searchPlaceholder: string;
    cart: string;
    playBtn: string;
    copyIpToast: string;
    themeLight: string;
    themeDark: string;
  };
  hero: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    copyIpLabel: string;
    copiedLabel: string;
    onlineLabel: string;
    offlineLabel: string;
    versionBadge: string;
  };
  home: {
    manifestoBadge: string;
    manifestoTitle: string;
    manifestoSubtitle: string;
    scaleKicker: string;
    scaleTitle: string;
    scaleSubtitle: string;
    bentoKicker: string;
    bentoTitle: string;
    bentoSubtitle: string;
    bentoCta: string;
    featuredKicker: string;
    featuredTitle: string;
    featuredSubtitle: string;
    featuredAllCta: string;
    compareKicker: string;
    compareTitle: string;
    compareSubtitle: string;
    compareColFeature: string;
    compareColLaconio: string;
    compareColOthers: string;
    stepsKicker: string;
    stepsTitle: string;
    stepsSubtitle: string;
    systemsKicker: string;
    systemsTitle: string;
    systemsSubtitle: string;
    systemsWikiCta: string;
    leaderboardKicker: string;
    leaderboardTitle: string;
    leaderboardSubtitle: string;
    leaderboardLiveNote: string;
    realmsKicker: string;
    realmsTitle: string;
    realmsSubtitle: string;
    openMapCta: string;
    openWikiCta: string;
    partnersTitle: string;
    reviewsKicker: string;
    reviewsTitle: string;
    reviewsSubtitle: string;
    ctaStripTitle: string;
    ctaStripSubtitle: string;
    ctaStripPrimary: string;
    ctaStripSecondary: string;
  };
  catalog: {
    kicker: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    sortLabel: string;
    sortPopular: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortName: string;
    shareLabel: string;
    shareCopied: string;
    filtersTitle: string;
    filtersReset: string;
    filtersHint: string;
    categoriesGroup: string;
    featuresGroup: string;
    allCategories: string;
    itemsCount: string;
    fromPrefix: string;
    configureCta: string;
    plansLabel: string;
    slotsLabel: string;
    emptyTitle: string;
    emptySubtitle: string;
    emptyReset: string;
  };
  product: {
    backToCatalog: string;
    shareBtn: string;
    choosePlan: string;
    chooseTerm: string;
    factStatus: string;
    factDelivery: string;
    factWarranty: string;
    statusActive: string;
    perksTitle: string;
    commandsTitle: string;
    kitContentsTitle: string;
    regularPrice: string;
    ourPrice: string;
    yourSavings: string;
    approxUah: string;
    buyNow: string;
    addToCart: string;
    addedToast: string;
    faqTitle: string;
    relatedTitle: string;
    customAmountNote: string;
  };
  cart: {
    kicker: string;
    title: string;
    step1: string;
    step2: string;
    step3: string;
    emptyTitle: string;
    emptySubtitle: string;
    emptyCta: string;
    buyerSection: string;
    nicknameLabel: string;
    nicknamePlaceholder: string;
    nicknameHint: string;
    contactLabel: string;
    contactPlaceholder: string;
    commentLabel: string;
    commentPlaceholder: string;
    promoPlaceholder: string;
    promoApply: string;
    promoApplied: string;
    promoInvalid: string;
    promoHint: string;
    consentRules: string;
    consentNick: string;
    receiptTitle: string;
    receiptOrderNo: string;
    receiptSubtotal: string;
    receiptDiscount: string;
    receiptTotal: string;
    receiptUahRate: string;
    proceedToPay: string;
    trustBadge: string;
    paymentTitle: string;
    paymentSubtitle: string;
    paymentStep1: string;
    paymentStep2: string;
    paymentStep3: string;
    openMonobankBtn: string;
    confirmPaidBtn: string;
    backToCartBtn: string;
    successTitle: string;
    successSubtitle: string;
    successCommandNote: string;
    successHomeBtn: string;
    successCatalogBtn: string;
  };
  faq: {
    kicker: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    emptySearch: string;
    rulesBannerTitle: string;
    rulesBannerSubtitle: string;
    rulesBannerCta: string;
  };
  rules: {
    kicker: string;
    title: string;
    subtitle: string;
    penaltyLabel: string;
    faqCtaTitle: string;
    faqCtaBtn: string;
  };
  footer: {
    tagline: string;
    colStore: string;
    colServer: string;
    colCommunity: string;
    colLegal: string;
    exchangeNote: string;
    serverIpLabel: string;
    versionLabel: string;
    notAffiliated: string;
  };
}

export const TRANSLATIONS: Record<LocaleCode, TranslationDictionary> = {
  ru: {
    nav: {
      store: 'Магазин',
      server: 'Сервер',
      community: 'Сообщество',
      catalog: 'Весь каталог',
      subscriptions: 'Подписки Lite / Pro / Full',
      kits: 'Обычные наборы',
      building: 'Строительные наборы',
      currency: 'Пополнить Лакоины (Ł)',
      wiki: 'Wiki механик',
      mapLaconio: 'Карта Laconio',
      mapMissaria: 'Карта Missaria',
      rules: 'Правила сервера',
      faq: 'Частые вопросы (FAQ)',
      discord: 'Discord-сервер',
      telegram: 'Telegram-канал',
      youtube: 'YouTube-канал',
      web3: 'Web3 / Telegram портал',
      searchPlaceholder: 'Поиск по магазину...',
      cart: 'Корзина',
      playBtn: 'Играть',
      copyIpToast: 'IP play.laconio.me скопирован ✓',
      themeLight: 'Светлая тема',
      themeDark: 'Тёмная тема',
    },
    hero: {
      kicker: 'Военно-политический Minecraft · Java 1.19.4',
      titleLine1: 'Строй государства.',
      titleLine2: 'Правь на одной карте.',
      subtitle:
        'Заводы, артиллерия, 18 видов кораблей и дирижаблей Missaria, живая биржа и дипломатия без Pay-to-Win. Твоя история на Laconio начинается с одного клика.',
      primaryCta: 'Открыть магазин',
      secondaryCta: 'Как начать играть',
      copyIpLabel: 'IP',
      copiedLabel: 'скопировано ✓',
      onlineLabel: 'онлайн',
      offlineLabel: 'сервер офлайн',
      versionBadge: 'Java 1.19.4',
    },
    home: {
      manifestoBadge: 'С 2021 года · Без Pay-to-Win',
      manifestoTitle: 'Политика, промышленность и честная война на одной карте',
      manifestoSubtitle:
        'Мы создаём глубокую геополитическую песочницу, где решают стратегия союза, логистика заводов и слаженность команды — а не размер доната.',
      scaleKicker: 'Прозрачный магазин',
      scaleTitle: '32 позиции с точным составом каждого слота',
      scaleSubtitle:
        'Никаких скрытых шансов и «котов в мешке». Вы заранее видите каждую зачарованную вещь, команду подписки и курс 1 ₴ = 2 Ł.',
      bentoKicker: 'Масштаб экосистемы',
      bentoTitle: 'Целый мир механик без установки модов',
      bentoSubtitle:
        'Самописные плагины Artillery, Eco, Raids, Trade, Wargoals и флот Missaria работают прямо на ванильном клиенте Java 1.19.4.',
      bentoCta: 'Перейти в каталог',
      featuredKicker: 'Витрина /donate',
      featuredTitle: 'Популярные подписки и наборы',
      featuredSubtitle:
        'Выбирайте срок подписки, сравнивайте команды и пополняйте лакоины через Monobank с зачислением за 1 минуту.',
      featuredAllCta: 'Смотреть все 32 товара',
      compareKicker: 'Почему игроки остаются с 2021 года',
      compareTitle: 'Laconio против обычных серверов',
      compareSubtitle: 'Сравните подход к экономике, военным механикам и честности магазина.',
      compareColFeature: 'Критерий',
      compareColLaconio: 'Laconio',
      compareColOthers: 'Обычные сервера',
      stepsKicker: 'Быстрый старт',
      stepsTitle: 'Как начать играть за 4 шага',
      stepsSubtitle: 'От копирования IP до основания собственного государства — меньше 5 минут.',
      systemsKicker: 'Что тебя ждёт',
      systemsTitle: 'Кастомный контент под военно-политический геймплей',
      systemsSubtitle:
        'Каждая механика связана с экономикой и дипломатией городов и подробно описана на wiki.laconio.me.',
      systemsWikiCta: 'Открыть гайд на Wiki',
      leaderboardKicker: 'Рейтинг Союзов',
      leaderboardTitle: 'Индустриальные лидеры карты',
      leaderboardSubtitle:
        'Заводы, шахты и нефтевышки соревнуются за опыт союза, влияние и контроль стратегических территорий.',
      leaderboardLiveNote: 'Данные синхронизируются с live-порталом laconio.me и картой map.laconio.me',
      realmsKicker: 'Миры и партнёры',
      realmsTitle: 'Две живые карты и сильное сообщество',
      realmsSubtitle:
        'Исследуйте границы государств Laconio, стройте флот на Missaria и участвуйте в дипломатических конференциях.',
      openMapCta: 'Открыть карту',
      openWikiCta: 'Документация',
      partnersTitle: 'Партнёры и сообщества Laconio',
      reviewsKicker: 'Голос комьюнити',
      reviewsTitle: 'Что говорят игроки из Discord и Telegram',
      reviewsSubtitle: 'Отзывы мэров, инженеров, капитанов флота и участников осад.',
      ctaStripTitle: 'Готов написать историю своего государства?',
      ctaStripSubtitle:
        'Заходи на play.laconio.me (1.19.4), вступай в Discord или загляни в магазин лакоинов.',
      ctaStripPrimary: 'Открыть магазин',
      ctaStripSecondary: 'Вступить в Discord',
    },
    catalog: {
      kicker: 'Официальный магазин Laconio',
      title: 'Каталог подписок, наборов и лакоинов',
      subtitle: 'Курс 1 ₴ = 2 Ł · Зачисление за 1 минуту · Выдача в игре командой /donate',
      searchPlaceholder: 'Найти подписку, набор или блок...',
      sortLabel: 'Сортировка',
      sortPopular: 'По популярности',
      sortPriceAsc: 'Сначала дешевле',
      sortPriceDesc: 'Сначала дороже',
      sortName: 'По названию',
      shareLabel: 'Поделиться',
      shareCopied: 'Ссылка на каталог скопирована ✓',
      filtersTitle: 'Фильтры',
      filtersReset: 'Сбросить',
      filtersHint: 'Клик: включить · Второй клик: исключить',
      categoriesGroup: 'Категории',
      featuresGroup: 'Особенности',
      allCategories: 'Все товары',
      itemsCount: 'позиций',
      fromPrefix: 'от',
      configureCta: 'Настроить',
      plansLabel: 'планов',
      slotsLabel: 'слотов',
      emptyTitle: 'По этим фильтрам ничего не найдено',
      emptySubtitle: 'Попробуйте снять исключающие фильтры или изменить поисковый запрос.',
      emptyReset: 'Сбросить фильтры',
    },
    product: {
      backToCatalog: 'Назад в каталог',
      shareBtn: 'Поделиться',
      choosePlan: 'Выбрать вариант',
      chooseTerm: 'Выбрать срок / объём',
      factStatus: 'Статус',
      factDelivery: 'Выдача',
      factWarranty: 'Условия',
      statusActive: 'В наличии',
      perksTitle: 'Преимущества и состав',
      commandsTitle: 'Доступные команды',
      kitContentsTitle: 'Состав набора',
      regularPrice: 'Обычная цена',
      ourPrice: 'Цена Laconio',
      yourSavings: 'Ваша выгода',
      approxUah: 'эквивалент в гривне',
      buyNow: 'Купить сейчас',
      addToCart: 'В корзину',
      addedToast: 'Добавлено в корзину ✓',
      faqTitle: 'Вопросы об этом товаре',
      relatedTitle: 'Похожие позиции',
      customAmountNote:
        'На банку Monobank можно перевести любую сумму — система начислит лакоины ровно по курсу 1 ₴ = 2 Ł.',
    },
    cart: {
      kicker: 'ЗАЩИЩЁННОЕ ОФОРМЛЕНИЕ',
      title: 'Корзина и выдача',
      step1: 'Корзина',
      step2: 'Оплата',
      step3: 'Выдача',
      emptyTitle: 'Ваша корзина пока пуста',
      emptySubtitle: 'Выберите подписку Lite/Pro/Full, боевой или строительный набор в каталоге.',
      emptyCta: 'Перейти в каталог',
      buyerSection: 'Данные игрока для выдачи',
      nicknameLabel: 'Игровой никнейм (Minecraft) *',
      nicknamePlaceholder: 'Например, Steve_UA',
      nicknameHint: 'Этот же ник нужно указать в комментарии при переводе на банку Monobank.',
      contactLabel: 'Discord или Telegram (для связи при ошибке)',
      contactPlaceholder: '@username или discord#tag',
      commentLabel: 'Комментарий к заказу (необязательно)',
      commentPlaceholder: 'Например, подарок для союзника по городу',
      promoPlaceholder: 'Промокод (LACONIO10, START, WAR2026)',
      promoApply: 'Применить',
      promoApplied: 'Промокод применён',
      promoInvalid: 'Промокод не найден',
      promoHint: 'Попробуйте промокоды: LACONIO10 (−10%), START (−15%) или WAR2026 (−20%)',
      consentRules: 'Я ознакомлен с правилами сервера Laconio и порядком выдачи через /donate',
      consentNick: 'Я проверил точность написания своего игрового никнейма',
      receiptTitle: 'ЧЕК LACONIO STORE',
      receiptOrderNo: 'ЗАКАЗ',
      receiptSubtotal: 'Подытог',
      receiptDiscount: 'Скидка',
      receiptTotal: 'К оплате',
      receiptUahRate: 'По курсу 1 ₴ = 2 Ł',
      proceedToPay: 'К оплате',
      trustBadge: 'Официальная банка Monobank · Зачисление до 1 мин',
      paymentTitle: 'Оплата через Monobank Jar',
      paymentSubtitle: 'Переведите точную сумму в гривнах на официальную банку Laconio и укажите ваш ник в комментарии.',
      paymentStep1: 'Скопируйте ваш игровой никнейм и сумму к переводу ниже.',
      paymentStep2: 'Откройте официальную банку Monobank и вставьте ник в поле комментария.',
      paymentStep3: 'После оплаты нажмите «Я оплатил» — лакоины появятся в игре за 1 минуту.',
      openMonobankBtn: 'Открыть Monobank Jar',
      confirmPaidBtn: 'Я перевёл — перейти к выдаче',
      backToCartBtn: 'Вернуться к корзине',
      successTitle: 'Заказ оформлен!',
      successSubtitle: 'Лакоины автоматически зачисляются на аккаунт в течение 1 минуты после подтверждения платежа.',
      successCommandNote: 'Зайдите на play.laconio.me (1.19.4) и введите в чате команду /donate для активации покупок.',
      successHomeBtn: 'На главную',
      successCatalogBtn: 'Вернуться в магазин',
    },
    faq: {
      kicker: 'База ответов',
      title: 'Частые вопросы',
      subtitle: 'Всё о подключении к play.laconio.me, лакоинах, подписках, артиллерии и флоте Missaria.',
      searchPlaceholder: 'Поиск по вопросам (например, /tfly, Monobank, 1.19.4)...',
      allCategories: 'Все темы',
      emptySearch: 'По вашему запросу ничего не найдено. Загляните в Discord — администрация поможет!',
      rulesBannerTitle: 'Ищете официальный свод правил?',
      rulesBannerSubtitle: 'Полные правила сервера Laconio (пункты 1.1–10) вынесены на отдельную страницу.',
      rulesBannerCta: 'Открыть правила',
    },
    rules: {
      kicker: 'Официальный свод Laconio',
      title: 'Правила сервера',
      subtitle: 'Играя на play.laconio.me, каждый участник соглашается соблюдать правила 1.1–10 для честной игры.',
      penaltyLabel: 'Наказание',
      faqCtaTitle: 'Остались вопросы по механикам или донату?',
      faqCtaBtn: 'Перейти в FAQ',
    },
    footer: {
      tagline: 'Военно-политический Minecraft сервер. Строй государства, веди войны, торгуй и правь на одной карте.',
      colStore: 'Магазин',
      colServer: 'Сервер',
      colCommunity: 'Сообщество',
      colLegal: 'Поддержка',
      exchangeNote: 'Курс магазина: 1 ₴ = 2 Ł · В игре: /donate',
      serverIpLabel: 'IP сервера',
      versionLabel: 'Версия Java',
      notAffiliated: 'Laconio не связан с Mojang AB и Microsoft. Все права на Minecraft принадлежат Mojang AB.',
    },
  },

  uk: {
    nav: {
      store: 'Магазин',
      server: 'Сервер',
      community: 'Спільнота',
      catalog: 'Увесь каталог',
      subscriptions: 'Підписки Lite / Pro / Full',
      kits: 'Звичайні набори',
      building: 'Будівельні набори',
      currency: 'Поповнити Лакоїни (Ł)',
      wiki: 'Wiki механік',
      mapLaconio: 'Карта Laconio',
      mapMissaria: 'Карта Missaria',
      rules: 'Правила сервера',
      faq: 'Часті питання (FAQ)',
      discord: 'Discord-сервер',
      telegram: 'Telegram-канал',
      youtube: 'YouTube-канал',
      web3: 'Web3 / Telegram портал',
      searchPlaceholder: 'Пошук по магазину...',
      cart: 'Кошик',
      playBtn: 'Грати',
      copyIpToast: 'IP play.laconio.me скопійовано ✓',
      themeLight: 'Світла тема',
      themeDark: 'Темна тема',
    },
    hero: {
      kicker: 'Військово-політичний Minecraft · Java 1.19.4',
      titleLine1: 'Будуй держави.',
      titleLine2: 'Прав на одній карті.',
      subtitle:
        'Заводи, артилерія, 18 видів кораблів і дирижаблів Missaria, жива біржа та дипломатія без Pay-to-Win. Твоя історія на Laconio починається з одного кліку.',
      primaryCta: 'Відкрити магазин',
      secondaryCta: 'Як почати грати',
      copyIpLabel: 'IP',
      copiedLabel: 'скопійовано ✓',
      onlineLabel: 'онлайн',
      offlineLabel: 'сервер офлайн',
      versionBadge: 'Java 1.19.4',
    },
    home: {
      manifestoBadge: 'З 2021 року · Без Pay-to-Win',
      manifestoTitle: 'Політика, промисловість і чесна війна на одній карті',
      manifestoSubtitle:
        'Ми створюємо глибоку геополітичну пісочницю, де вирішують стратегія союзу, логістика заводів та злагодженість команди — а не розмір донату.',
      scaleKicker: 'Прозорий магазин',
      scaleTitle: '32 позиції з точним складом кожного слота',
      scaleSubtitle:
        'Жодних прихованих шансів. Ви заздалегідь бачите кожен зачарований предмет, команди підписки та фіксований курс 1 ₴ = 2 Ł.',
      bentoKicker: 'Масштаб екосистеми',
      bentoTitle: 'Цілий світ механік без встановлення модів',
      bentoSubtitle:
        'Самописні плагіни Artillery, Eco, Raids, Trade, Wargoals та флот Missaria працюють прямо на ванільному клієнті Java 1.19.4.',
      bentoCta: 'Перейти до каталогу',
      featuredKicker: 'Вітрина /donate',
      featuredTitle: 'Популярні підписки та набори',
      featuredSubtitle:
        'Обирайте термін підписки, порівнюйте команди та поповнюйте лакоїни через Monobank із зарахуванням за 1 хвилину.',
      featuredAllCta: 'Дивитись усі 32 товари',
      compareKicker: 'Чому гравці залишаються з 2021 року',
      compareTitle: 'Laconio проти звичайних серверів',
      compareSubtitle: 'Порівняйте підхід до економіки, військових механік та чесності магазину.',
      compareColFeature: 'Критерій',
      compareColLaconio: 'Laconio',
      compareColOthers: 'Звичайні сервери',
      stepsKicker: 'Швидкий старт',
      stepsTitle: 'Як почати грати за 4 кроки',
      stepsSubtitle: 'Від копіювання IP до заснування власної держави — менше 5 хвилин.',
      systemsKicker: 'Що на тебе чекає',
      systemsTitle: 'Кастомний контент для військово-політичного геймплею',
      systemsSubtitle:
        'Кожна механіка повʼязана з економікою та дипломатією міст і детально описана на wiki.laconio.me.',
      systemsWikiCta: 'Відкрити гайд на Wiki',
      leaderboardKicker: 'Рейтинг Союзів',
      leaderboardTitle: 'Індустріальні лідери карти',
      leaderboardSubtitle:
        'Заводи, шахти та нафтовишки змагаються за досвід союзу, вплив та контроль стратегічних територій.',
      leaderboardLiveNote: 'Дані синхронізуються з live-порталом laconio.me та картою map.laconio.me',
      realmsKicker: 'Світи та партнери',
      realmsTitle: 'Дві живі карти та сильна спільнота',
      realmsSubtitle:
        'Досліджуйте кордони держав Laconio, будуйте флот на Missaria та беріть участь у дипломатичних конференціях.',
      openMapCta: 'Відкрити карту',
      openWikiCta: 'Документація',
      partnersTitle: 'Партнери та спільноти Laconio',
      reviewsKicker: 'Голос комʼюніті',
      reviewsTitle: 'Що кажуть гравці з Discord та Telegram',
      reviewsSubtitle: 'Відгуки мерів, інженерів, капітанів флоту та учасників облог.',
      ctaStripTitle: 'Готовий написати історію своєї держави?',
      ctaStripSubtitle:
        'Заходь на play.laconio.me (1.19.4), приєднуйся до Discord або відкрий магазин лакоїнів.',
      ctaStripPrimary: 'Відкрити магазин',
      ctaStripSecondary: 'Вступити в Discord',
    },
    catalog: {
      kicker: 'Офіційний магазин Laconio',
      title: 'Каталог підписок, наборів і лакоїнів',
      subtitle: 'Курс 1 ₴ = 2 Ł · Зарахування за 1 хвилину · Видача у грі командою /donate',
      searchPlaceholder: 'Знайти підписку, набір або блок...',
      sortLabel: 'Сортування',
      sortPopular: 'За популярністю',
      sortPriceAsc: 'Спочатку дешевші',
      sortPriceDesc: 'Спочатку дорожчі',
      sortName: 'За назвою',
      shareLabel: 'Поділитися',
      shareCopied: 'Посилання на каталог скопійовано ✓',
      filtersTitle: 'Фільтри',
      filtersReset: 'Скинути',
      filtersHint: 'Клік: включити · Другий клік: виключити',
      categoriesGroup: 'Категорії',
      featuresGroup: 'Особливості',
      allCategories: 'Усі товари',
      itemsCount: 'позицій',
      fromPrefix: 'від',
      configureCta: 'Налаштувати',
      plansLabel: 'планів',
      slotsLabel: 'слотів',
      emptyTitle: 'За цими фільтрами нічого не знайдено',
      emptySubtitle: 'Спробуйте зняти фільтри виключення або змінити пошуковий запит.',
      emptyReset: 'Скинути фільтри',
    },
    product: {
      backToCatalog: 'Назад до каталогу',
      shareBtn: 'Поділитися',
      choosePlan: 'Вибрати варіант',
      chooseTerm: 'Вибрати термін / обсяг',
      factStatus: 'Статус',
      factDelivery: 'Видача',
      factWarranty: 'Умови',
      statusActive: 'У наявності',
      perksTitle: 'Переваги та склад',
      commandsTitle: 'Доступні команди',
      kitContentsTitle: 'Склад набору',
      regularPrice: 'Звичайна ціна',
      ourPrice: 'Ціна Laconio',
      yourSavings: 'Ваша економія',
      approxUah: 'еквівалент у гривні',
      buyNow: 'Купити зараз',
      addToCart: 'До кошика',
      addedToast: 'Додано до кошика ✓',
      faqTitle: 'Питання про цей товар',
      relatedTitle: 'Схожі позиції',
      customAmountNote:
        'На банку Monobank можна переказати будь-яку суму — система нарахує лакоїни рівно за курсом 1 ₴ = 2 Ł.',
    },
    cart: {
      kicker: 'ЗАХИЩЕНЕ ОФОРМЛЕННЯ',
      title: 'Кошик та видача',
      step1: 'Кошик',
      step2: 'Оплата',
      step3: 'Видача',
      emptyTitle: 'Ваш кошик поки порожній',
      emptySubtitle: 'Оберіть підписку Lite/Pro/Full, бойовий або будівельний набір у каталозі.',
      emptyCta: 'Перейти до каталогу',
      buyerSection: 'Дані гравця для видачі',
      nicknameLabel: 'Ігровий нікнейм (Minecraft) *',
      nicknamePlaceholder: 'Наприклад, Steve_UA',
      nicknameHint: 'Цей самий нік потрібно вказати в коментарі при переказі на банку Monobank.',
      contactLabel: 'Discord або Telegram (для звʼязку у разі помилки)',
      contactPlaceholder: '@username або discord#tag',
      commentLabel: 'Коментар до замовлення (необовʼязково)',
      commentPlaceholder: 'Наприклад, подарунок союзнику по місту',
      promoPlaceholder: 'Промокод (LACONIO10, START, WAR2026)',
      promoApply: 'Застосувати',
      promoApplied: 'Промокод застосовано',
      promoInvalid: 'Промокод не знайдено',
      promoHint: 'Спробуйте промокоди: LACONIO10 (−10%), START (−15%) або WAR2026 (−20%)',
      consentRules: 'Я ознайомлений із правилами сервера Laconio та порядком видачі через /donate',
      consentNick: 'Я перевірив точність написання свого ігрового нікнейму',
      receiptTitle: 'ЧЕК LACONIO STORE',
      receiptOrderNo: 'ЗАМОВЛЕННЯ',
      receiptSubtotal: 'Підсумок',
      receiptDiscount: 'Знижка',
      receiptTotal: 'До сплати',
      receiptUahRate: 'За курсом 1 ₴ = 2 Ł',
      proceedToPay: 'До оплати',
      trustBadge: 'Офіційна банка Monobank · Зарахування до 1 хв',
      paymentTitle: 'Оплата через Monobank Jar',
      paymentSubtitle: 'Перекажіть точну суму у гривнях на офіційну банку Laconio та вкажіть свій нік у коментарі.',
      paymentStep1: 'Скопіюйте свій ігровий нікнейм і суму переказу нижче.',
      paymentStep2: 'Відкрийте офіційну банку Monobank і вставте нік у поле коментаря.',
      paymentStep3: 'Після оплати натисніть «Я оплатив» — лакоїни зʼявляться в грі за 1 хвилину.',
      openMonobankBtn: 'Відкрити Monobank Jar',
      confirmPaidBtn: 'Я переказав — перейти до видачі',
      backToCartBtn: 'Повернутися до кошика',
      successTitle: 'Замовлення оформлено!',
      successSubtitle: 'Лакоїни автоматично зараховуються на акаунт протягом 1 хвилини після підтвердження платежу.',
      successCommandNote: 'Зайдіть на play.laconio.me (1.19.4) і введіть у чаті команду /donate для активації покупок.',
      successHomeBtn: 'На головну',
      successCatalogBtn: 'Повернутися в магазин',
    },
    faq: {
      kicker: 'База відповідей',
      title: 'Поширені питання',
      subtitle: 'Усе про підключення до play.laconio.me, лакоїни, підписки, артилерію та флот Missaria.',
      searchPlaceholder: 'Пошук по питаннях (наприклад, /tfly, Monobank, 1.19.4)...',
      allCategories: 'Усі теми',
      emptySearch: 'За вашим запитом нічого не знайдено. Загляньте в Discord — адміністрація допоможе!',
      rulesBannerTitle: 'Шукаєте офіційний звід правил?',
      rulesBannerSubtitle: 'Повні правила сервера Laconio (пункти 1.1–10) винесені на окрему сторінку.',
      rulesBannerCta: 'Відкрити правила',
    },
    rules: {
      kicker: 'Офіційний звід Laconio',
      title: 'Правила сервера',
      subtitle: 'Граючи на play.laconio.me, кожен учасник погоджується дотримуватися правил 1.1–10 для чесної гри.',
      penaltyLabel: 'Покарання',
      faqCtaTitle: 'Залишилися питання щодо механік чи донату?',
      faqCtaBtn: 'Перейти в FAQ',
    },
    footer: {
      tagline: 'Військово-політичний Minecraft сервер. Будуй держави, веди війни, торгуй та прав на одній карті.',
      colStore: 'Магазин',
      colServer: 'Сервер',
      colCommunity: 'Спільнота',
      colLegal: 'Підтримка',
      exchangeNote: 'Курс магазину: 1 ₴ = 2 Ł · У грі: /donate',
      serverIpLabel: 'IP сервера',
      versionLabel: 'Версія Java',
      notAffiliated: 'Laconio не повʼязаний із Mojang AB та Microsoft. Усі права на Minecraft належать Mojang AB.',
    },
  },

  en: {
    nav: {
      store: 'Store',
      server: 'Server',
      community: 'Community',
      catalog: 'Full Catalog',
      subscriptions: 'Lite / Pro / Full Plans',
      kits: 'Gameplay Kits',
      building: 'Building Kits',
      currency: 'Top Up Lakoins (Ł)',
      wiki: 'Mechanics Wiki',
      mapLaconio: 'Laconio Live Map',
      mapMissaria: 'Missaria Live Map',
      rules: 'Server Rules',
      faq: 'FAQ',
      discord: 'Discord Server',
      telegram: 'Telegram Channel',
      youtube: 'YouTube Channel',
      web3: 'Web3 / Telegram Portal',
      searchPlaceholder: 'Search store items...',
      cart: 'Cart',
      playBtn: 'Play',
      copyIpToast: 'Server IP play.laconio.me copied ✓',
      themeLight: 'Light mode',
      themeDark: 'Dark mode',
    },
    hero: {
      kicker: 'Military-Political Minecraft · Java 1.19.4',
      titleLine1: 'Build nations.',
      titleLine2: 'Rule one living map.',
      subtitle:
        'Custom mines & factories, physics artillery, 18 Missaria ships & airships, a floating-price exchange, and diplomacy with zero Pay-to-Win.',
      primaryCta: 'Explore Store',
      secondaryCta: 'How to Start',
      copyIpLabel: 'IP',
      copiedLabel: 'copied ✓',
      onlineLabel: 'online',
      offlineLabel: 'server offline',
      versionBadge: 'Java 1.19.4',
    },
    home: {
      manifestoBadge: 'Since 2021 · Fair Play',
      manifestoTitle: 'Geopolitics, industry, and real warfare on one map',
      manifestoSubtitle:
        'A deep military-political sandbox where alliance strategy, factory logistics, and teamwork decide wars — never Pay-to-Win perks.',
      scaleKicker: 'Transparent Store',
      scaleTitle: '32 curated items with every slot disclosed',
      scaleSubtitle:
        'No loot-box gambling. Preview exact kits, commands, and our transparent 1 UAH = 2 Ł exchange rate upfront.',
      bentoKicker: 'Custom Ecosystem',
      bentoTitle: 'Deep custom mechanics with zero mods required',
      bentoSubtitle:
        'In-house Artillery, Eco, Raids, Trade, Wargoals, and Missaria naval plugins run natively on Minecraft Java 1.19.4.',
      bentoCta: 'Browse Catalog',
      featuredKicker: '/donate Showcase',
      featuredTitle: 'Popular Subscriptions & Kits',
      featuredSubtitle:
        'Compare Lite, Pro, and lifetime Full perks, configure kits, and top up Lakoins via Monobank in under 1 minute.',
      featuredAllCta: 'View all 32 items',
      compareKicker: 'Built to last since 2021',
      compareTitle: 'Laconio vs Typical Servers',
      compareSubtitle: 'See how our economy, warfare plugins, and fair store stack up.',
      compareColFeature: 'Feature',
      compareColLaconio: 'Laconio',
      compareColOthers: 'Typical Servers',
      stepsKicker: 'Quick Start',
      stepsTitle: 'Start playing in 4 steps',
      stepsSubtitle: 'From copying the IP to founding your first industrial nation in under 5 minutes.',
      systemsKicker: 'What Awaits You',
      systemsTitle: 'Custom systems engineered for geopolitics',
      systemsSubtitle: 'Every mechanic connects to Towny diplomacy and is documented on wiki.laconio.me.',
      systemsWikiCta: 'Read on Wiki',
      leaderboardKicker: 'Union Rankings',
      leaderboardTitle: 'Industrial leaders of the map',
      leaderboardSubtitle:
        'Factories, mines, and oil rigs compete for union XP, influence, and strategic territory.',
      leaderboardLiveNote: 'Synced with the live laconio.me portal and map.laconio.me',
      realmsKicker: 'Worlds & Partners',
      realmsTitle: 'Two live worlds and an active community',
      realmsSubtitle:
        'Track nation borders on Laconio, command fleets on Missaria, and join live summits in Discord.',
      openMapCta: 'Open Live Map',
      openWikiCta: 'Documentation',
      partnersTitle: 'Laconio Community Partners',
      reviewsKicker: 'Community Voices',
      reviewsTitle: 'What players say on Discord & Telegram',
      reviewsSubtitle: 'Stories from town mayors, redstone engineers, fleet captains, and siege commanders.',
      ctaStripTitle: 'Ready to write your nation’s history?',
      ctaStripSubtitle: 'Join play.laconio.me (Java 1.19.4), hop into Discord, or browse the Lakoin store.',
      ctaStripPrimary: 'Open Store',
      ctaStripSecondary: 'Join Discord',
    },
    catalog: {
      kicker: 'Official Laconio Store',
      title: 'Subscriptions, Kits & Lakoins',
      subtitle: 'Rate 1 ₴ = 2 Ł · 1-minute delivery · Redeem in-game with /donate',
      searchPlaceholder: 'Search plans, kits, or blocks...',
      sortLabel: 'Sort',
      sortPopular: 'Most popular',
      sortPriceAsc: 'Price: low to high',
      sortPriceDesc: 'Price: high to low',
      sortName: 'Name A–Z',
      shareLabel: 'Share',
      shareCopied: 'Catalog link copied ✓',
      filtersTitle: 'Filters',
      filtersReset: 'Reset',
      filtersHint: 'Click: include · Second click: exclude',
      categoriesGroup: 'Categories',
      featuresGroup: 'Highlights',
      allCategories: 'All items',
      itemsCount: 'items',
      fromPrefix: 'from',
      configureCta: 'Configure',
      plansLabel: 'plans',
      slotsLabel: 'slots',
      emptyTitle: 'No items match these filters',
      emptySubtitle: 'Try clearing excluded filters or searching for another term.',
      emptyReset: 'Reset filters',
    },
    product: {
      backToCatalog: 'Back to catalog',
      shareBtn: 'Share',
      choosePlan: 'Choose plan',
      chooseTerm: 'Choose duration / pack',
      factStatus: 'Status',
      factDelivery: 'Delivery',
      factWarranty: 'Terms',
      statusActive: 'Available',
      perksTitle: 'Benefits & Contents',
      commandsTitle: 'Included commands',
      kitContentsTitle: 'Kit summary',
      regularPrice: 'Regular price',
      ourPrice: 'Laconio price',
      yourSavings: 'You save',
      approxUah: 'UAH equivalent',
      buyNow: 'Buy now',
      addToCart: 'Add to cart',
      addedToast: 'Added to cart ✓',
      faqTitle: 'Questions about this item',
      relatedTitle: 'Similar items',
      customAmountNote:
        'You can transfer any custom amount to our Monobank Jar — Lakoins are credited at 1 UAH = 2 Ł.',
    },
    cart: {
      kicker: 'SECURE CHECKOUT',
      title: 'Cart & Delivery',
      step1: 'Cart',
      step2: 'Payment',
      step3: 'Delivery',
      emptyTitle: 'Your cart is empty',
      emptySubtitle: 'Pick a Lite/Pro/Full subscription, combat kit, or building pack from the catalog.',
      emptyCta: 'Browse catalog',
      buyerSection: 'Player details for delivery',
      nicknameLabel: 'Minecraft Nickname *',
      nicknamePlaceholder: 'e.g. Steve_UA',
      nicknameHint: 'Enter this exact nickname in the Monobank Jar payment comment.',
      contactLabel: 'Discord or Telegram (for support if needed)',
      contactPlaceholder: '@username or discord#tag',
      commentLabel: 'Order note (optional)',
      commentPlaceholder: 'e.g. gift for a town ally',
      promoPlaceholder: 'Promo code (LACONIO10, START, WAR2026)',
      promoApply: 'Apply',
      promoApplied: 'Promo applied',
      promoInvalid: 'Invalid promo code',
      promoHint: 'Try promo codes: LACONIO10 (−10%), START (−15%), or WAR2026 (−20%)',
      consentRules: 'I agree to Laconio server rules and /donate delivery terms',
      consentNick: 'I verified that my Minecraft nickname is spelled accurately',
      receiptTitle: 'LACONIO STORE RECEIPT',
      receiptOrderNo: 'ORDER',
      receiptSubtotal: 'Subtotal',
      receiptDiscount: 'Discount',
      receiptTotal: 'Total due',
      receiptUahRate: 'At official rate 1 ₴ = 2 Ł',
      proceedToPay: 'Proceed to payment',
      trustBadge: 'Official Monobank Jar · Delivery within 1 min',
      paymentTitle: 'Pay via Monobank Jar',
      paymentSubtitle: 'Transfer the exact UAH amount to the official Laconio jar with your nickname in the comment.',
      paymentStep1: 'Copy your Minecraft nickname and transfer amount below.',
      paymentStep2: 'Open the official Monobank Jar and paste your nickname in the comment field.',
      paymentStep3: 'Click "I have paid" below — Lakoins arrive in-game within 1 minute.',
      openMonobankBtn: 'Open Monobank Jar',
      confirmPaidBtn: 'I have paid — continue to delivery',
      backToCartBtn: 'Back to cart',
      successTitle: 'Order confirmed!',
      successSubtitle: 'Lakoins are credited automatically within 1 minute once payment is received.',
      successCommandNote: 'Join play.laconio.me (1.19.4) and run /donate in chat to claim your items.',
      successHomeBtn: 'Back to home',
      successCatalogBtn: 'Continue shopping',
    },
    faq: {
      kicker: 'Help Center',
      title: 'Frequently Asked Questions',
      subtitle: 'Everything about joining play.laconio.me, Lakoins, subscriptions, Artillery, and Missaria.',
      searchPlaceholder: 'Search questions (e.g. /tfly, Monobank, 1.19.4)...',
      allCategories: 'All topics',
      emptySearch: 'No matching questions found. Ask our team anytime on Discord!',
      rulesBannerTitle: 'Looking for official server rules?',
      rulesBannerSubtitle: 'Read the complete Laconio server rules (clauses 1.1–10) on the dedicated rules page.',
      rulesBannerCta: 'Read Rules',
    },
    rules: {
      kicker: 'Official Laconio Charter',
      title: 'Server Rules',
      subtitle: 'By playing on play.laconio.me, every player agrees to follow rules 1.1–10 for fair play.',
      penaltyLabel: 'Penalty',
      faqCtaTitle: 'Still have questions about mechanics or store delivery?',
      faqCtaBtn: 'Open FAQ',
    },
    footer: {
      tagline: 'Military-political Minecraft server. Build nations, wage wars, trade, and rule on one map.',
      colStore: 'Store',
      colServer: 'Server',
      colCommunity: 'Community',
      colLegal: 'Support',
      exchangeNote: 'Store rate: 1 ₴ = 2 Ł · In-game: /donate',
      serverIpLabel: 'Server IP',
      versionLabel: 'Java Version',
      notAffiliated: 'Laconio is not affiliated with Mojang AB or Microsoft. Minecraft is a trademark of Mojang AB.',
    },
  },
};

export const getTranslation = (locale: LocaleCode): TranslationDictionary =>
  TRANSLATIONS[locale] ?? TRANSLATIONS.ru;
