export type ProductCategory = 'subscriptions' | 'kits' | 'building' | 'currency';

export type ProductDeliveryType = 'instant' | 'ingame' | 'monobank';

export type ProductStatus = 'active' | 'popular' | 'new';

export type ProductTag =
  | 'popular'
  | 'forever'
  | 'flight'
  | 'combat'
  | 'building'
  | 'economy'
  | 'instant';

export interface ProductTermOption {
  id: string;
  label: string;
  durationShort: string;
  lakoin: number;
  originalLakoin?: number;
  uah: number;
  perMonthLakoin?: number;
  badge?: string;
  discountPercent?: number;
}

export interface ProductPlanOption {
  id: string;
  name: string;
  subtitle: string;
  badge?: string;
  fromLakoin: number;
  terms: ProductTermOption[];
  perks: string[];
  commands?: string[];
  kitSummary?: string;
  deliveryLabel: string;
  warrantyLabel: string;
}

export interface ProductFaqItem {
  q: string;
  a: string;
}

export interface CatalogProduct {
  id: string;
  slug: string;
  name: string;
  shortTagline: string;
  description: string;
  category: ProductCategory;
  status: ProductStatus;
  deliveryType: ProductDeliveryType;
  deliveryLabel: string;
  warrantyLabel: string;
  image: string;
  tint: string;
  iconKey: string;
  fromLakoin: number;
  originalLakoin?: number;
  discountPercent?: number;
  featured: boolean;
  popularRank?: number;
  tags: ProductTag[];
  slotCount?: number;
  highlights: string[];
  plans: ProductPlanOption[];
  defaultPlanId: string;
  faqs: ProductFaqItem[];
}

export interface CatalogCategoryMeta {
  id: ProductCategory;
  label: string;
  shortLabel: string;
  description: string;
  count: number;
  accent: string;
}

export interface CatalogFilterFacet {
  id: ProductTag;
  label: string;
  group: 'feature' | 'delivery';
}

export interface PromoCodeInfo {
  code: string;
  discountPercent: number;
  description: string;
}

/** Official exchange rate: 1 UAH = 2 Ł (Lakoins) */
export const LAKOIN_PER_UAH = 2;

export const toUah = (lakoin: number): number => Math.ceil(lakoin / LAKOIN_PER_UAH);

export const PROMO_CODES: PromoCodeInfo[] = [
  {
    code: 'LACONIO10',
    discountPercent: 10,
    description: 'Скидка 10% для всех игроков Laconio',
  },
  {
    code: 'START',
    discountPercent: 15,
    description: 'Стартовый бонус 15% на первый заказ',
  },
  {
    code: 'WAR2026',
    discountPercent: 20,
    description: 'Сезонный военный промокод −20%',
  },
];

const LITE_COMMANDS: string[] = [
  '/pweather — личная погода',
  '/ptime — личное время суток',
  '/near — игроки в радиусе 200 блоков',
  '/position — координаты любого игрока',
  '/seen — история заходов любого игрока',
  '/sethome /delhome /homes — до 5 домашних точек',
  '/workbench (/wb, /craft) — виртуальный верстак',
  '/anvil — виртуальная наковальня в любом месте',
  '/cartographytable, /stonecutter, /loom — переносные столы',
  '/ci (/clearinventory) — очистка инвентаря с подтверждением',
  '/disposal — быстрая утилизация лишних предметов',
  '/hat — надеть любой предмет на голову',
  '/repair — починка предмета в руке (КД 15 мин)',
  'Цветовые коды в сообщениях игрового чата',
];

const PRO_EXTRA_COMMANDS: string[] = [
  '/tfly — полёт в границах своего города для строительства',
  '/enderchest (/echest, /ec) — виртуальный эндер-сундук',
  '/grindstone — снятие чар и починка в любом месте',
  '/feed (КД 10 мин) и /heal (КД 20 мин)',
  '/back — возврат к точке прошлой телепортации (КД 2 часа)',
  '/tpa (КД 3 мин) и /tpahere (КД 10 мин)',
  '/ext (потушить себя) и /suicide',
];

const FULL_EXTRA_COMMANDS: string[] = [
  '/t set mapcolor [цвет] — кастомный цвет города на динамической карте',
  '/n set mapcolor [цвет] — цвет и границы нации на карте map.laconio.me',
  'kit Спонсор (КД 30 дней) и kit Various (КД 15 дней)',
  'Разовая выдача kit Лайт и kit PRO при активации',
];

const SUBSCRIPTION_PLANS: ProductPlanOption[] = [
  {
    id: 'lite',
    name: 'Подписка Lite',
    subtitle: 'Базовый комфорт: kit Лайт (35 слотов), 5 домов, переносные столы и /repair',
    fromLakoin: 299,
    deliveryLabel: 'Активация через /donate',
    warrantyLabel: 'На весь срок подписки',
    kitSummary:
      'kit Лайт (КД 30 дней): 35 слотов — зачарованная железная броня (Prot III / Unb III), алмазные меч, кирка, топор, лопата, лук, арбалет, трезубец, золотые и зачар. яблоки, 2 панциря шалкера, стол зачарования и рудные блоки.',
    commands: LITE_COMMANDS,
    perks: [
      'kit Лайт каждые 30 дней (35 слотов с алмазным снаряжением)',
      'До 5 личных точек дома (/sethome)',
      'Переносные верстак, наковальня, камнерез и ткацкий станок',
      'Починка предметов в руке (/repair, КД 15 мин)',
      'Поиск игроков рядом (/near 200 бл.) и /position',
      'Цветовые коды в чате, /hat, /pweather и /ptime',
    ],
    terms: [
      {
        id: 'lite-30d',
        label: '30 дней',
        durationShort: '30 дней',
        lakoin: 299,
        uah: toUah(299),
        perMonthLakoin: 299,
      },
      {
        id: 'lite-90d',
        label: '90 дней',
        durationShort: '90 дней',
        lakoin: 749,
        originalLakoin: 897,
        uah: toUah(749),
        perMonthLakoin: 250,
        badge: '−17%',
        discountPercent: 17,
      },
    ],
  },
  {
    id: 'pro',
    name: 'Подписка Pro',
    subtitle: 'Полёт в городах (/tfly), kit PRO + kit Лайт, эндер-сундук, /heal и /tpa',
    badge: 'Хит выбора',
    fromLakoin: 599,
    deliveryLabel: 'Активация через /donate',
    warrantyLabel: 'На весь срок подписки',
    kitSummary:
      'kit Лайт (КД 30 дней) + kit PRO (КД 30 дней): полный арсенал и ускоренный старт в новом городе или сезоне.',
    commands: [...PRO_EXTRA_COMMANDS, ...LITE_COMMANDS],
    perks: [
      'Полёт в границах города (/tfly) для быстрого строительства',
      'Оба набора: kit Лайт + kit PRO (КД 30 дней)',
      'Виртуальный эндер-сундук (/ec) и точило (/grindstone)',
      'Восстановление еды (/feed) и здоровья (/heal)',
      'Телепортация к игрокам (/tpa, /tpahere) и возврат (/back)',
      'Все 18 команд и преимуществ подписки Lite',
    ],
    terms: [
      {
        id: 'pro-30d',
        label: '1 месяц',
        durationShort: '30 дней',
        lakoin: 599,
        uah: toUah(599),
        perMonthLakoin: 599,
      },
      {
        id: 'pro-90d',
        label: '3 месяца',
        durationShort: '90 дней',
        lakoin: 1499,
        originalLakoin: 1797,
        uah: toUah(1499),
        perMonthLakoin: 500,
        badge: '−17%',
        discountPercent: 17,
      },
    ],
  },
  {
    id: 'full',
    name: 'Подписка Full',
    subtitle: 'Навсегда: все команды Pro + цвета города и нации на карте + 4 кита',
    badge: 'Навсегда',
    fromLakoin: 2699,
    deliveryLabel: 'Активация через /donate',
    warrantyLabel: 'Пожизненный статус',
    kitSummary:
      'kit Спонсор (КД 30 дней) + kit Various (КД 15 дней) + разовая выдача kit Лайт и kit PRO.',
    commands: [...FULL_EXTRA_COMMANDS, ...PRO_EXTRA_COMMANDS, ...LITE_COMMANDS],
    perks: [
      'Выдаётся навсегда — без повторного продления',
      'Кастомный цвет города на карте (/t set mapcolor)',
      'Кастомный цвет и границы нации (/n set mapcolor)',
      'Регулярные наборы kit Спонсор (30д) и kit Various (15д)',
      'Полёт в городах (/tfly), /ec, /heal, /feed, /tpa, /back',
      'Все команды и преимущества Lite и Pro без ограничений',
    ],
    terms: [
      {
        id: 'full-forever',
        label: 'Навсегда',
        durationShort: 'Навсегда',
        lakoin: 2699,
        uah: toUah(2699),
        badge: 'Навсегда',
      },
    ],
  },
];

const LAKOIN_PLANS: ProductPlanOption[] = [
  {
    id: 'pack-100',
    name: '100 Лакоинов (Ł)',
    subtitle: 'Стартовое пополнение — хватит на базовый набор Наездник, Шахтер или Древесный',
    fromLakoin: 100,
    deliveryLabel: 'Monobank · до 1 мин',
    warrantyLabel: 'Курс 1 ₴ = 2 Ł',
    perks: [
      'Мгновенное зачисление на баланс /donate в течение 1 минуты',
      'Официальный курс сервера: 1 гривна = 2 лакоина (Ł)',
      'Достаточно для наборов от 75 Ł до 99 Ł',
      'Укажите игровой ник в комментарии при переводе на банку Monobank',
    ],
    terms: [
      {
        id: 'lakoin-100-once',
        label: '100 Ł',
        durationShort: '50 ₴',
        lakoin: 100,
        uah: 50,
      },
    ],
  },
  {
    id: 'pack-300',
    name: '300 Лакоинов (Ł)',
    subtitle: 'Оптимально для подписки Lite (299 Ł) или топового комплекта Воин (299 Ł)',
    badge: 'Популярный',
    fromLakoin: 300,
    deliveryLabel: 'Monobank · до 1 мин',
    warrantyLabel: 'Курс 1 ₴ = 2 Ł',
    perks: [
      'Хватает на 30 дней подписки Lite (299 Ł) или набор Воин (299 Ł)',
      'Автовыдача на игровой баланс в течение 1 минуты',
      'Тратьте частями на любые киты и услуги через /donate',
      'Поддержка ручной проверки в Discord при опечатке в нике',
    ],
    terms: [
      {
        id: 'lakoin-300-once',
        label: '300 Ł',
        durationShort: '150 ₴',
        lakoin: 300,
        uah: 150,
        badge: 'Lite / Воин',
      },
    ],
  },
  {
    id: 'pack-600',
    name: '600 Лакоинов (Ł)',
    subtitle: 'Ровно под подписку Pro на месяц (599 Ł) с полётом /tfly в городах',
    fromLakoin: 600,
    deliveryLabel: 'Monobank · до 1 мин',
    warrantyLabel: 'Курс 1 ₴ = 2 Ł',
    perks: [
      'Покрывает подписку Pro на 30 дней (599 Ł) с полётом /tfly',
      'Или 4 любых набора категории 149 Ł (Чародей, Алхимик, Фермер)',
      'Зачисление в течение 1 минуты после оплаты по нику',
      'Баланс лакоинов не сгорает между месяцами',
    ],
    terms: [
      {
        id: 'lakoin-600-once',
        label: '600 Ł',
        durationShort: '300 ₴',
        lakoin: 600,
        uah: 300,
        badge: 'Pro 30д',
      },
    ],
  },
  {
    id: 'pack-1500',
    name: '1500 Лакоинов (Ł)',
    subtitle: 'Подписка Pro на 3 месяца (1499 Ł) или полное снабжение нового государства',
    badge: 'Для нации',
    fromLakoin: 1500,
    deliveryLabel: 'Monobank · до 1 мин',
    warrantyLabel: 'Курс 1 ₴ = 2 Ł',
    perks: [
      'Хватает на Pro на 90 дней (1499 Ł) с экономией 17%',
      'Или на 10 строительных наборов для возведения столицы и укреплений',
      'Более половины стоимости вечного статуса Full (2699 Ł)',
      'Моментальное пополнение через Monobank Jar по вашему нику',
    ],
    terms: [
      {
        id: 'lakoin-1500-once',
        label: '1500 Ł',
        durationShort: '750 ₴',
        lakoin: 1500,
        uah: 750,
        badge: 'Pro 90д',
      },
    ],
  },
];

const SUBSCRIPTION_FAQS: ProductFaqItem[] = [
  {
    q: 'Как активируется подписка после пополнения?',
    a: 'После перевода на Monobank Jar с указанием игрового ника лакоины зачисляются за 1 минуту. Откройте меню /donate на сервере play.laconio.me и активируйте выбранный тариф в один клик.',
  },
  {
    q: 'Работает ли /tfly во время осад и за пределами города?',
    a: 'Команда /tfly открывает полёт исключительно в границах вашего города (Towny) для удобного строительства и не даёт нечестного преимущества в открытом PvP.',
  },
  {
    q: 'Сохраняется ли подписка Full навсегда?',
    a: 'Да, статус Full (2699 Ł) выдаётся бессрочно вместе с цветами города и нации на динамической карте map.laconio.me.',
  },
];

const KIT_FAQS: ProductFaqItem[] = [
  {
    q: 'Как получить набор в игре?',
    a: 'Пополните баланс лакоинов (1 ₴ = 2 Ł), введите на сервере команду /donate, выберите нужный набор и освободите достаточно слотов в инвентаре перед получением.',
  },
  {
    q: 'Можно ли купить один и тот же набор несколько раз?',
    a: 'Да, обычные и строительные наборы приобретаются разово за лакоины без подписки — их можно покупать повторно для себя или союзников по городу.',
  },
];

const CURRENCY_FAQS: ProductFaqItem[] = [
  {
    q: 'Какой официальный курс лакоинов?',
    a: 'Фиксированный курс сервера Laconio: 1 гривна (UAH) = 2 лакоина (Ł). Вы можете перевести любую произвольную сумму на официальную банку Monobank — баланс рассчитается автоматически.',
  },
  {
    q: 'Что делать, если я ошибся в нике при оплате?',
    a: 'Не переживайте: при ошибке в комментарии к платежу свяжитесь с администрацией в нашем Discord-сервере с квитанцией, и лакоины будут зачислены вручную в течение дня.',
  },
];

interface KitSeed {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: 'kits' | 'building';
  image: string;
  tint: string;
  iconKey: string;
  slotCount: number;
  shortTagline: string;
  description: string;
  highlights: string[];
  tags: ProductTag[];
  featured?: boolean;
  popularRank?: number;
}

const makeKitProduct = (seed: KitSeed): CatalogProduct => {
  const plan: ProductPlanOption = {
    id: `${seed.id}-single`,
    name: `Набор «${seed.name}»`,
    subtitle: seed.shortTagline,
    badge: seed.featured ? 'Популярный' : undefined,
    fromLakoin: seed.price,
    deliveryLabel: 'Выдача через /donate',
    warrantyLabel: 'Полный комплект слотов',
    kitSummary: `${seed.slotCount} заполненных слотов инвентаря.`,
    perks: seed.highlights,
    terms: [
      {
        id: `${seed.id}-1x`,
        label: '1 набор',
        durationShort: `${seed.slotCount} сл.`,
        lakoin: seed.price,
        uah: toUah(seed.price),
      },
      {
        id: `${seed.id}-3x`,
        label: '3 набора',
        durationShort: 'Для города',
        lakoin: seed.price * 3,
        uah: toUah(seed.price * 3),
        badge: 'Отряду',
      },
    ],
  };

  return {
    id: seed.id,
    slug: seed.slug,
    name: seed.name,
    shortTagline: seed.shortTagline,
    description: seed.description,
    category: seed.category,
    status: seed.featured ? 'popular' : 'active',
    deliveryType: 'ingame',
    deliveryLabel: 'Через /donate',
    warrantyLabel: 'Моментально',
    image: seed.image,
    tint: seed.tint,
    iconKey: seed.iconKey,
    fromLakoin: seed.price,
    featured: Boolean(seed.featured),
    popularRank: seed.popularRank,
    tags: seed.tags,
    slotCount: seed.slotCount,
    highlights: seed.highlights,
    plans: [plan],
    defaultPlanId: plan.id,
    faqs: KIT_FAQS,
  };
};

const REGULAR_KIT_SEEDS: KitSeed[] = [
  {
    id: 'kit-warrior',
    slug: 'kit-voin',
    name: 'Воин',
    price: 299,
    category: 'kits',
    image: './assets/generated/kit-warrior.png',
    tint: '#EA580C',
    iconKey: 'Swords',
    slotCount: 18,
    shortTagline: 'Полный зачарованный незеритовый сет, щит, лук Flame/Power IV и арбалет',
    description:
      'Флагманский боевой комплект для осад (/raid) и войн наций. Включает полную зачарованную незеритовую броню, меч Sharpness IV / Sweeping Edge III, топор Sharpness IV, огненный лук, скорострельный арбалет и алмазную конскую броню.',
    highlights: [
      'Незеритовая броня: Protection III, Thorns II, Unbreaking III, Respiration III, Feather Falling III',
      'Незеритовый меч (Sharpness IV, Sweeping Edge III, Unbreaking III) и топор (Sharpness IV)',
      'Лук (Flame, Power IV, Unbreaking III) + арбалет (Quick Charge III, Unbreaking III)',
      'Щит (Unbreaking III), алмазная конская броня, седло и стаки золотой моркови',
    ],
    tags: ['popular', 'combat', 'instant'],
    featured: true,
    popularRank: 4,
  },
  {
    id: 'kit-engineer',
    slug: 'kit-inzhener',
    name: 'Инженер',
    price: 249,
    category: 'kits',
    image: './assets/generated/kit-engineer.png',
    tint: '#DC2626',
    iconKey: 'Cpu',
    slotCount: 30,
    shortTagline: '30 слотов редстоун-автоматики: поршни, слизь, мёд, раздатчики и схемы',
    description:
      'Комплект для проектирования заводов, оборонительных механизмов и логистических линий. Содержит стаки поршней, блоков слизи и мёда, раздатчиков, компараторов, повторителей, рельс и редстоун-ламп.',
    highlights: [
      '64× блока слизи + 64× блока мёда + 64× раздатчика + 64× нотных блока',
      '64× липких поршня + 128× обычных поршней для промышленных схем',
      'Стаки редстоун-факелов, ламп, рычагов, плит, крюков и рельс',
      'Компараторы и повторители для точной настройки заводов и ворот',
    ],
    tags: ['popular', 'economy', 'building', 'instant'],
    featured: true,
    popularRank: 5,
  },
  {
    id: 'kit-wizard',
    slug: 'kit-charodey',
    name: 'Чародей',
    price: 149,
    category: 'kits',
    image: './assets/generated/kit-wizard.png',
    tint: '#8B5CF6',
    iconKey: 'Sparkles',
    slotCount: 18,
    shortTagline: '9 топовых зачарованных книг (3× Mending, 3× Unb III, 3× Prot IV) и опыт',
    description:
      'Готовая библиотека для мгновенного зачарования экипировки города. Включает 2 стола зачарования, 64 книжные полки, 4 стака пузырьков опыта и 9 редких книг с Починкой, Прочностью III и Защитой IV.',
    highlights: [
      '3× книги Mending (Починка) + 3× Unbreaking III + 3× Protection IV',
      '4×64 пузырьков опыта (256 шт.) для моментального наложения чар',
      '2 стола зачарования и 64 книжные полки для базы нации',
      'Стаки кожи и бумаги для крафта дополнительных книг',
    ],
    tags: ['popular', 'combat', 'instant'],
    featured: true,
    popularRank: 6,
  },
  {
    id: 'kit-alchemist',
    slug: 'kit-alhimik',
    name: 'Алхимик',
    price: 149,
    category: 'kits',
    image: './assets/generated/kit-alchemist.png',
    tint: '#10B981',
    iconKey: 'FlaskConical',
    slotCount: 21,
    shortTagline: 'Полная лаборатория зельеварения: 6 стоек, огненный порошок, слёзы гаста и нарост',
    description:
      'Промышленный запас ингредиентов для варки боевых и защитных зелий перед осадой. 6 варочных стоек, котлы, 64 пузырька, огненный порошок, слёзы гаста, адский нарост, маринованные паучьи глаза и сгустки магмы.',
    highlights: [
      '6 зельеварок, 2 котла, 4 ведра воды и 64 стеклянных пузырька',
      '64× огненного порошка + 32× адского нароста + 8× слёз гаста',
      '64× маринованных паучьих глаза + 32× сгустка магмы',
      'Полный набор вспомогательных реагентов на 21 слот',
    ],
    tags: ['combat', 'economy', 'instant'],
    featured: true,
    popularRank: 7,
  },
  {
    id: 'kit-farmer',
    slug: 'kit-fermer',
    name: 'Фермер',
    price: 149,
    category: 'kits',
    image: './assets/generated/kit-alchemist.png',
    tint: '#65A30D',
    iconKey: 'Wheat',
    slotCount: 33,
    shortTagline: '33 слота аграрной экономики: 3 стака сена, 16 ульев, компостеры и все семена',
    description:
      'Основа продовольственной безопасности государства. Включает все виды семян и культур, 16 ульев, 16 компостеров, 16 вёдер, 3 стака снопов сена, какао-бобы и саженцы для крупных ферм и торговли на бирже /trade.',
    highlights: [
      '3×64 снопов сена, 16 компостеров, 16 ульев и 16 вёдер',
      'Полный набор семян: пшеница, арбуз, тыква, свёкла, какао-бобы',
      '32 стеклянных пузырька для сбора мёда и крафта напитков',
      '33 слота сельхоз-ресурсов для быстрого запуска ферм города',
    ],
    tags: ['economy', 'instant'],
  },
  {
    id: 'kit-mount2',
    slug: 'kit-naezdnik-plus',
    name: 'Наездник+',
    price: 149,
    category: 'kits',
    image: './assets/generated/kit-cavalry.png',
    tint: '#0284C7',
    iconKey: 'Compass',
    slotCount: 17,
    shortTagline: 'Кавалерийский отряд: 6 лошадей, 6 сёдел, алмазная и железная броня',
    description:
      'Расширенный набор мобильной кавалерии для разведки и стремительных налётов. Обеспечивает скакунами сразу целый отряд из 6 бойцов.',
    highlights: [
      '6 яиц призыва лошадей и 6 сёдел для всего отряда',
      '16 поводков и 16 именных бирок',
      'Комплекты алмазной и железной конской брони',
      'Запас корма и яблок для приручения и лечения лошадей',
    ],
    tags: ['combat', 'instant'],
  },
  {
    id: 'kit-hunter',
    slug: 'kit-ohotnik',
    name: 'Охотник',
    price: 119,
    category: 'kits',
    image: './assets/generated/kit-warrior.png',
    tint: '#15803D',
    iconKey: 'Crosshair',
    slotCount: 18,
    shortTagline: 'Зачарованный лук Power II, алмазный меч Sharpness III, щит и железная броня',
    description:
      'Сбалансированный боевой и разведывательный комплект для ранней и средней стадии сезона. Отлично подходит для охраны границ и рейдов.',
    highlights: [
      'Алмазный меч (Sharpness III, Unbreaking III) и щит (Unbreaking III)',
      'Зачарованный лук (Power II, Unbreaking III) + обычные и спектральные стрелы',
      'Полный сет зачарованной железной брони (Protection III, Unbreaking III)',
      'Стаки жареной баранины, факелов и древесины для похода',
    ],
    tags: ['combat', 'instant'],
  },
  {
    id: 'kit-blacksmith',
    slug: 'kit-kuznec',
    name: 'Кузнец',
    price: 99,
    category: 'kits',
    image: './assets/generated/kit-engineer.png',
    tint: '#78716C',
    iconKey: 'Hammer',
    slotCount: 15,
    shortTagline: 'Кузнечный цех: 4 стака железа, 2 стака золота, 3 наковальни и 8 плавилен',
    description:
      'Всё необходимое для оснащения государственной кузницы и промышленной переплавки руд.',
    highlights: [
      '4×64 железных слитков + 2×64 золотых слитков + 32 угольных блока',
      '3 наковальни, 8 плавильных печей, 4 точила',
      '4 стола кузнеца и 4 камнереза для мастерской города',
      'Идеальный старт для производства снаряжения и торговли',
    ],
    tags: ['economy', 'building', 'instant'],
  },
  {
    id: 'kit-miner',
    slug: 'kit-shahter',
    name: 'Шахтер',
    price: 89,
    category: 'kits',
    image: './assets/generated/kit-builder.png',
    tint: '#64748B',
    iconKey: 'Pickaxe',
    slotCount: 27,
    shortTagline: 'Алмазные кирка и лопата, запас железных кирок и защитная броня (27 слотов)',
    description:
      'Экспедиционный набор для глубокой выработки шахт и подземных ресурсов с надёжной бронёй и запасом провизии.',
    highlights: [
      'Алмазная кирка, алмазная лопата и запасные железные кирки',
      'Зачарованная железная броня (Protection III, Aqua Affinity, Respiration I, Unbreaking III)',
      '2×64 жареной баранины, стаки дуба и факелов для долгих экспедиций',
      '27 слотов практичного шахтёрского снаряжения',
    ],
    tags: ['economy', 'instant'],
  },
  {
    id: 'kit-mount',
    slug: 'kit-naezdnik',
    name: 'Наездник',
    price: 75,
    category: 'kits',
    image: './assets/generated/kit-cavalry.png',
    tint: '#B45309',
    iconKey: 'Flag',
    slotCount: 8,
    shortTagline: 'Доступный транспорт на старте: 2 лошади, 2 седла, железная броня и 64 яблока',
    description:
      'Компактный набор для быстрого перемещения по большой политической карте Laconio с первого дня игры.',
    highlights: [
      '2 яйца призыва лошади и 2 седла',
      '2 комплекта железной конской брони',
      '8 поводков, 4 именные бирки и 64 яблока',
      'Самая доступная цена для старта путешествий — всего 75 Ł',
    ],
    tags: ['instant'],
  },
];

const BUILDING_KIT_SEEDS: KitSeed[] = [
  {
    id: 'build-obsidian',
    slug: 'build-obsidian',
    name: 'Обсидиан',
    price: 150,
    category: 'building',
    image: './assets/generated/kit-builder.png',
    tint: '#4C1D95',
    iconKey: 'Shield',
    slotCount: 18,
    shortTagline: '13 стаков обсидиана + 4 стака плачущего обсидиана + алмазная кирка Eff IV',
    description:
      'Тяжёлый фортификационный набор для бункеров, цитаделей и защиты от фугасных снарядов артиллерии.',
    highlights: [
      '13×64 блоков обсидиана для сверхпрочных укреплений',
      '4×64 плачущего обсидиана для декора и ворот',
      'Алмазная кирка (Efficiency IV, Unbreaking III)',
      'Выдерживает интенсивные осады и артобстрелы',
    ],
    tags: ['popular', 'building', 'combat', 'instant'],
    featured: true,
    popularRank: 8,
  },
  {
    id: 'build-end',
    slug: 'build-end',
    name: 'Энд',
    price: 150,
    category: 'building',
    image: './assets/generated/kit-builder.png',
    tint: '#A855F7',
    iconKey: 'Castle',
    slotCount: 36,
    shortTagline: '35 стаков пурпура, колонн, эндерняка и стержней Энда + кирка Eff IV',
    description:
      'Монументальный набор блоков Края для возведения величественных башен, храмов и дворцов.',
    highlights: [
      '35 стаков блоков: пурпур, пурпурные колонны, эндерняк и стержни Энда',
      'Алмазная кирка (Efficiency IV, Unbreaking III)',
      'Полный инвентарь (36 слотов) редких архитектурных материалов',
    ],
    tags: ['building', 'instant'],
  },
  {
    id: 'build-quartz',
    slug: 'build-kvarcevyy',
    name: 'Кварцевый',
    price: 150,
    category: 'building',
    image: './assets/generated/kit-builder.png',
    tint: '#94A3B8',
    iconKey: 'Landmark',
    slotCount: 28,
    shortTagline: '27 стаков кварцевых блоков и колонн для столиц и сенатов + кирка Eff IV',
    description:
      'Классический античный и неоклассический камень для правительственных зданий, посольств и площадей наций.',
    highlights: [
      '27×64 кварцевых блоков и резного кварца',
      'Алмазная кирка (Efficiency IV, Unbreaking III)',
      'Идеальная палитра для столиц и дипломатических залов',
    ],
    tags: ['building', 'instant'],
  },
  {
    id: 'build-nether1',
    slug: 'build-adskiy-1',
    name: 'Адский I',
    price: 149,
    category: 'building',
    image: './assets/generated/kit-builder.png',
    tint: '#B91C1C',
    iconKey: 'Flame',
    slotCount: 35,
    shortTagline: '33 стака багровых и искажённых стеблей, чернита и адского кирпича + 2 инструмента',
    description:
      'Премиальная палитра Незера с тёмным чернитом, багровой и искажённой древесиной плюс алмазные кирка и топор.',
    highlights: [
      '33 стака багровых и искажённых стеблей, чернита и адского кирпича',
      'Алмазная кирка (Efficiency IV, Unbreaking III)',
      'Алмазный топор (Efficiency IV, Unbreaking III)',
    ],
    tags: ['building', 'instant'],
  },
  {
    id: 'build-bricks',
    slug: 'build-kirpichnyy',
    name: 'Кирпичный',
    price: 149,
    category: 'building',
    image: './assets/generated/kit-builder.png',
    tint: '#C2410C',
    iconKey: 'Blocks',
    slotCount: 28,
    shortTagline: '27 стаков строительного кирпича для фабрик и кварталов + кирка Eff IV',
    description:
      'Индустриальный кирпич для заводских корпусов, европейских улиц, вокзалов и жилых кварталов.',
    highlights: [
      '27×64 строительного кирпича',
      'Алмазная кирка (Efficiency IV, Unbreaking III)',
      'Аутентичная эстетика индустриальных городов Laconio',
    ],
    tags: ['building', 'instant'],
  },
  {
    id: 'build-prismarine',
    slug: 'build-prizmarinnovyy',
    name: 'Призмаринновый',
    price: 149,
    category: 'building',
    image: './assets/generated/kit-builder.png',
    tint: '#0D9488',
    iconKey: 'Anchor',
    slotCount: 28,
    shortTagline: '27 стаков призмариновых кирпичей, призмарина и морских фонарей + кирка Eff IV',
    description:
      'Морская бирюзовая архитектура для портов, верфей Missaria, маяков и набережных.',
    highlights: [
      '27 стаков призмариновых кирпичей, тёмного и обычного призмарина',
      'Морские фонари для яркой подсветки портов и площадей',
      'Алмазная кирка (Efficiency IV, Unbreaking III)',
    ],
    tags: ['building', 'instant'],
  },
  {
    id: 'build-light',
    slug: 'build-svetovoy',
    name: 'Световой',
    price: 149,
    category: 'building',
    image: './assets/generated/kit-builder.png',
    tint: '#EAB308',
    iconKey: 'Sun',
    slotCount: 28,
    shortTagline: '28 стаков факелов, светокамня, фонарей и декоративных светильников',
    description:
      'Комплексное уличное и интерьерное освещение целого города и сети подземных туннелей.',
    highlights: [
      '28 полных стаков источников света: факелы, светокамень, фонари',
      'Защита городских улиц и пригородов от спавна мобов',
      'Хватит на полную иллюминацию столицы и портов',
    ],
    tags: ['building', 'instant'],
  },
  {
    id: 'build-concrete',
    slug: 'build-betonnyy',
    name: 'Бетонный',
    price: 125,
    category: 'building',
    image: './assets/generated/kit-builder.png',
    tint: '#6366F1',
    iconKey: 'Layers',
    slotCount: 36,
    shortTagline: '35 стаков цветного бетона всех оттенков + алмазная кирка Eff IV',
    description:
      'Полная палитра насыщенного цветного бетона для современной архитектуры, флагов и государственных символов.',
    highlights: [
      '35×64 готового цветного бетона (красный, оранжевый, жёлтый, лайм, зелёный, бирюзовый и др.)',
      'Алмазная кирка (Efficiency IV, Unbreaking III)',
      'Не требует замачивания бетонного порошка вручную',
    ],
    tags: ['building', 'instant'],
  },
  {
    id: 'build-ice',
    slug: 'build-ledyanoy',
    name: 'Ледяной',
    price: 125,
    category: 'building',
    image: './assets/generated/kit-builder.png',
    tint: '#0EA5E9',
    iconKey: 'Snowflake',
    slotCount: 36,
    shortTagline: '35 стаков плотного и синего льда для скоростных магистралей + кирка Eff IV',
    description:
      'Незаменимый набор для прокладки скоростных ледяных дорог в Незере и северных цитаделей.',
    highlights: [
      '35 стаков плотного и синего льда для лодочных магистралей',
      'Алмазная кирка (Efficiency IV, Unbreaking III)',
      'Связывает удалённые города и заводы в единую транспортную сеть',
    ],
    tags: ['building', 'economy', 'instant'],
  },
  {
    id: 'build-wool',
    slug: 'build-sherst',
    name: 'Шерсть',
    price: 125,
    category: 'building',
    image: './assets/generated/kit-builder.png',
    tint: '#F43F5E',
    iconKey: 'Palette',
    slotCount: 36,
    shortTagline: '33 стака цветной шерсти для парусов, флагов и декора + 3× ножницы Unb III',
    description:
      'Огромный запас шерсти для парусов кораблей и дирижаблей Missaria, знамён наций и коврового декора.',
    highlights: [
      '33×64 блоков шерсти для строительства парусов, флагов и шатров',
      '3× зачарованных ножниц (Unbreaking III)',
      'Отлично подходит для верфей и флотских государств',
    ],
    tags: ['building', 'instant'],
  },
  {
    id: 'build-nether2',
    slug: 'build-adskiy-2',
    name: 'Адский II',
    price: 99,
    category: 'building',
    image: './assets/generated/kit-builder.png',
    tint: '#991B1B',
    iconKey: 'Mountain',
    slotCount: 35,
    shortTagline: '33 стака незерака, почвы душ и базальта + алмазные кирка и лопата Eff IV',
    description:
      'Суровые вулканические породы и базальт для промышленных крепостей и тёмного ландшафтного дизайна.',
    highlights: [
      '33 стака незерака, почвы душ и базальта',
      'Алмазная кирка (Efficiency IV, Unbreaking III)',
      'Алмазная лопата (Efficiency IV, Unbreaking III)',
    ],
    tags: ['building', 'instant'],
  },
  {
    id: 'build-flowers',
    slug: 'build-cvetochnyy',
    name: 'Цветочный',
    price: 99,
    category: 'building',
    image: './assets/generated/kit-builder.png',
    tint: '#EC4899',
    iconKey: 'Flower2',
    slotCount: 21,
    shortTagline: '21 стак разнообразных цветов для парков, садов и красителей',
    description:
      'Полная ботаническая коллекция Minecraft: тюльпаны всех цветов, синие орхидеи, васильки, ландыши, маки и одуванчики.',
    highlights: [
      '21 стак живых цветов для городских парков и скверов',
      'Мгновенный источник всех базовых красителей для баннеров и шерсти',
      'Создаёт уютную атмосферу мирных кварталов',
    ],
    tags: ['building', 'instant'],
  },
  {
    id: 'build-ground',
    slug: 'build-pochva',
    name: 'Почва',
    price: 75,
    category: 'building',
    image: './assets/generated/kit-builder.png',
    tint: '#4D7C0F',
    iconKey: 'Trees',
    slotCount: 36,
    shortTagline: '35 стаков земли, дёрна и багрового нилия + алмазная кирка Eff IV',
    description:
      'Масштабный терраформинг: выравнивание островов, насыпи для крепостей и зелёные террасы городов.',
    highlights: [
      '35 стаков земли, блоков травы и багрового нилия',
      'Алмазная кирка (Efficiency IV, Unbreaking III)',
      'Минимальная цена — 75 Ł за полный инвентарь грунта',
    ],
    tags: ['building', 'instant'],
  },
  {
    id: 'build-sand',
    slug: 'build-peschanyy',
    name: 'Песчаный',
    price: 75,
    category: 'building',
    image: './assets/generated/kit-builder.png',
    tint: '#D97706',
    iconKey: 'Pyramid',
    slotCount: 29,
    shortTagline: '27 стаков терракоты, красного и обычного песка + кирка и лопата Eff IV',
    description:
      'Тёплые пустынные и средиземноморские блоки для терракотовых крыш, стекольного производства и южных городов.',
    highlights: [
      '27 стаков терракоты, красного песка и песчаных пород',
      'Алмазная кирка и алмазная лопата (Efficiency IV, Unbreaking III)',
      'Отличный запас песка под переплавку в стекло',
    ],
    tags: ['building', 'instant'],
  },
  {
    id: 'build-wood',
    slug: 'build-drevesnyy',
    name: 'Древесный',
    price: 75,
    category: 'building',
    image: './assets/generated/kit-builder.png',
    tint: '#92400E',
    iconKey: 'TreePine',
    slotCount: 36,
    shortTagline: '35 стаков брёвен тёмного дуба, ели и других пород + алмазный топор Eff IV',
    description:
      'Базовый строительный и кораблестроительный набор: 35 стаков цельной древесины для корпусов кораблей, домов и укреплений.',
    highlights: [
      '35×64 брёвен разных пород (тёмный дуб, ель и др.)',
      'Алмазный топор (Efficiency IV, Unbreaking III)',
      'Хит для основания нового города и верфи — всего 75 Ł',
    ],
    tags: ['building', 'instant'],
  },
];

const SUBSCRIPTION_PRODUCTS: CatalogProduct[] = [
  {
    id: 'sub-full',
    slug: 'full',
    name: 'Подписка Full',
    shortTagline: 'Вечный статус: /tfly, 4 кита, цвета города и нации на карте map.laconio.me',
    description:
      'Максимальная бессрочная привилегия Laconio. Включает полёт в городах (/tfly), регулярные наборы kit Спонсор (30д) и kit Various (15д), разовые kit Лайт и kit PRO, а также эксклюзивную кастомизацию цвета города и нации на динамической карте.',
    category: 'subscriptions',
    status: 'popular',
    deliveryType: 'ingame',
    deliveryLabel: 'Через /donate',
    warrantyLabel: 'Навсегда',
    image: './assets/generated/sub-full.png',
    tint: '#D97706',
    iconKey: 'Crown',
    fromLakoin: 2699,
    featured: true,
    popularRank: 1,
    tags: ['popular', 'forever', 'flight', 'instant'],
    highlights: [
      'Выдаётся навсегда без ежемесячного продления',
      '/t set mapcolor и /n set mapcolor — свой цвет на динамической карте',
      'kit Спонсор (КД 30д) + kit Various (КД 15д) + kit Лайт и kit PRO',
      'Полёт в городах (/tfly), /ec, /heal, /feed, /tpa, /back и все команды Lite/Pro',
    ],
    plans: SUBSCRIPTION_PLANS,
    defaultPlanId: 'full',
    faqs: SUBSCRIPTION_FAQS,
  },
  {
    id: 'sub-pro',
    slug: 'pro',
    name: 'Подписка Pro',
    shortTagline: 'Полёт в городах (/tfly), kit PRO + kit Лайт, /ec, /heal, /feed и /tpa',
    description:
      'Самый популярный статус среди мэров и строителей. Открывает полёт в границах города (/tfly), виртуальный эндер-сундук, быстрое лечение и телепортации, а при покупке на 3 месяца даёт экономию 17%.',
    category: 'subscriptions',
    status: 'popular',
    deliveryType: 'ingame',
    deliveryLabel: 'Через /donate',
    warrantyLabel: '30 или 90 дней',
    image: './assets/generated/sub-pro.png',
    tint: '#FF7E00',
    iconKey: 'Feather',
    fromLakoin: 599,
    originalLakoin: 719,
    discountPercent: 17,
    featured: true,
    popularRank: 2,
    tags: ['popular', 'flight', 'instant'],
    highlights: [
      '/tfly — свободный полёт в границах вашего города для строительства',
      'Оба регулярных набора: kit PRO и kit Лайт (КД 30 дней)',
      '/enderchest, /grindstone, /heal, /feed, /back, /tpa и /tpahere',
      'Экономия 17% при оформлении сразу на 3 месяца (1499 Ł)',
    ],
    plans: SUBSCRIPTION_PLANS,
    defaultPlanId: 'pro',
    faqs: SUBSCRIPTION_FAQS,
  },
  {
    id: 'sub-lite',
    slug: 'lite',
    name: 'Подписка Lite',
    shortTagline: 'kit Лайт (35 слотов), 5 точек дома, /repair, /near и переносные столы',
    description:
      'Комфортный старт на военно-политическом сервере: регулярный kit Лайт с алмазным снаряжением и зачарованной железной бронёй, 5 точек дома, мобильные верстак и наковальня, /repair и цветной чат.',
    category: 'subscriptions',
    status: 'active',
    deliveryType: 'ingame',
    deliveryLabel: 'Через /donate',
    warrantyLabel: '30 или 90 дней',
    image: './assets/generated/sub-lite.png',
    tint: '#F59E0B',
    iconKey: 'ShieldCheck',
    fromLakoin: 299,
    originalLakoin: 360,
    discountPercent: 17,
    featured: true,
    popularRank: 3,
    tags: ['popular', 'economy', 'instant'],
    highlights: [
      'kit Лайт каждые 30 дней: алмазные инструменты и оружие, броня Prot III, ресурсы',
      'До 5 домашних точек (/sethome) и переносные столы крафта',
      'Починка /repair (КД 15 мин), /near (200 бл.), /position и /seen',
      'Экономия 17% при оформлении на 90 дней (749 Ł)',
    ],
    plans: SUBSCRIPTION_PLANS,
    defaultPlanId: 'lite',
    faqs: SUBSCRIPTION_FAQS,
  },
];

const CURRENCY_PRODUCTS: CatalogProduct[] = [
  {
    id: 'lakoin-100',
    slug: 'lakoin-100',
    name: '100 Лакоинов (Ł)',
    shortTagline: 'Пополнение на 50 ₴ · мгновенное зачисление за 1 минуту',
    description:
      'Стартовый пакет официальной валюты Laconio по курсу 1 ₴ = 2 Ł. Подойдёт для покупки первого игрового или строительного набора через /donate.',
    category: 'currency',
    status: 'active',
    deliveryType: 'monobank',
    deliveryLabel: 'Monobank · 1 мин',
    warrantyLabel: 'Курс 1 ₴ = 2 Ł',
    image: './assets/generated/lakoin-coin.png',
    tint: '#F59E0B',
    iconKey: 'Coins',
    fromLakoin: 100,
    featured: false,
    tags: ['economy', 'instant'],
    highlights: [
      '100 Ł на игровой баланс за 50 ₴ (курс 1 ₴ = 2 Ł)',
      'Автозачисление в течение 1 минуты по игровому нику',
      'Подходит для наборов от 75 Ł до 99 Ł в /donate',
    ],
    plans: LAKOIN_PLANS,
    defaultPlanId: 'pack-100',
    faqs: CURRENCY_FAQS,
  },
  {
    id: 'lakoin-300',
    slug: 'lakoin-300',
    name: '300 Лакоинов (Ł)',
    shortTagline: 'Пополнение на 150 ₴ · ровно на подписку Lite или набор Воин',
    description:
      'Самый удобный пакет лакоинов: полностью покрывает подписку Lite на 30 дней (299 Ł) или флагманский незеритовый комплект Воин (299 Ł).',
    category: 'currency',
    status: 'popular',
    deliveryType: 'monobank',
    deliveryLabel: 'Monobank · 1 мин',
    warrantyLabel: 'Курс 1 ₴ = 2 Ł',
    image: './assets/generated/lakoin-coin.png',
    tint: '#FF8C1A',
    iconKey: 'Coins',
    fromLakoin: 300,
    featured: true,
    popularRank: 9,
    tags: ['popular', 'economy', 'instant'],
    highlights: [
      '300 Ł за 150 ₴ — хватает на Lite (299 Ł) или Воин (299 Ł)',
      'Моментальное пополнение через Monobank Jar по нику',
      'Можно тратить частями на любые киты через /donate',
    ],
    plans: LAKOIN_PLANS,
    defaultPlanId: 'pack-300',
    faqs: CURRENCY_FAQS,
  },
  {
    id: 'lakoin-600',
    slug: 'lakoin-600',
    name: '600 Лакоинов (Ł)',
    shortTagline: 'Пополнение на 300 ₴ · покрывает подписку Pro с /tfly на месяц',
    description:
      'Оптимальный запас валюты для активации подписки Pro (599 Ł / мес) либо комбинации из 4 наборов развития города.',
    category: 'currency',
    status: 'active',
    deliveryType: 'monobank',
    deliveryLabel: 'Monobank · 1 мин',
    warrantyLabel: 'Курс 1 ₴ = 2 Ł',
    image: './assets/generated/lakoin-coin.png',
    tint: '#EA580C',
    iconKey: 'Coins',
    fromLakoin: 600,
    featured: false,
    tags: ['economy', 'instant'],
    highlights: [
      '600 Ł за 300 ₴ — хватает на подписку Pro (599 Ł)',
      'Зачисление в игру за 1 минуту',
      'Несгораемый баланс лакоинов на аккаунте',
    ],
    plans: LAKOIN_PLANS,
    defaultPlanId: 'pack-600',
    faqs: CURRENCY_FAQS,
  },
  {
    id: 'lakoin-1500',
    slug: 'lakoin-1500',
    name: '1500 Лакоинов (Ł)',
    shortTagline: 'Пополнение на 750 ₴ · подписка Pro на 3 месяца или снабжение нации',
    description:
      'Крупный пакет для глав государств и активных игроков: хватает на 3 месяца подписки Pro (1499 Ł) или десяток строительных и боевых наборов.',
    category: 'currency',
    status: 'popular',
    deliveryType: 'monobank',
    deliveryLabel: 'Monobank · 1 мин',
    warrantyLabel: 'Курс 1 ₴ = 2 Ł',
    image: './assets/generated/lakoin-coin.png',
    tint: '#D97706',
    iconKey: 'Coins',
    fromLakoin: 1500,
    featured: true,
    popularRank: 10,
    tags: ['popular', 'economy', 'instant'],
    highlights: [
      '1500 Ł за 750 ₴ — хватает на Pro 90 дней (1499 Ł)',
      'Быстрая выдача через Monobank Jar по вашему нику',
      'Идеально для совместных проектов города или союза',
    ],
    plans: LAKOIN_PLANS,
    defaultPlanId: 'pack-1500',
    faqs: CURRENCY_FAQS,
  },
];

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  ...SUBSCRIPTION_PRODUCTS,
  ...REGULAR_KIT_SEEDS.map(makeKitProduct),
  ...BUILDING_KIT_SEEDS.map(makeKitProduct),
  ...CURRENCY_PRODUCTS,
];

export const CATALOG_CATEGORIES: CatalogCategoryMeta[] = [
  {
    id: 'subscriptions',
    label: 'Подписки',
    shortLabel: 'Подписки',
    description: 'Lite, Pro и вечная Full — команды комфорта, /tfly и цвета на карте',
    count: SUBSCRIPTION_PRODUCTS.length,
    accent: '#FF7E00',
  },
  {
    id: 'kits',
    label: 'Обычные наборы',
    shortLabel: 'Наборы',
    description: '10 готовых комплектов: от Наездника до незеритового Воина и Инженера',
    count: REGULAR_KIT_SEEDS.length,
    accent: '#EA580C',
  },
  {
    id: 'building',
    label: 'Строительные наборы',
    shortLabel: 'Стройка',
    description: '15 архитектурных и фортификационных наборов блоков с алмазными инструментами',
    count: BUILDING_KIT_SEEDS.length,
    accent: '#0D9488',
  },
  {
    id: 'currency',
    label: 'Лакоины (Ł)',
    shortLabel: 'Лакоины',
    description: 'Пополнение серверной валюты по курсу 1 ₴ = 2 Ł через Monobank за 1 минуту',
    count: CURRENCY_PRODUCTS.length,
    accent: '#D97706',
  },
];

export const CATALOG_FILTER_FACETS: CatalogFilterFacet[] = [
  { id: 'popular', label: 'Популярное', group: 'feature' },
  { id: 'forever', label: 'Навсегда', group: 'feature' },
  { id: 'flight', label: 'Полёт в городе (/tfly)', group: 'feature' },
  { id: 'combat', label: 'Бой и осады', group: 'feature' },
  { id: 'building', label: 'Строительство', group: 'feature' },
  { id: 'economy', label: 'Экономика и фарм', group: 'feature' },
  { id: 'instant', label: 'Выдача за 1 мин', group: 'delivery' },
];

export const getProductBySlug = (slug: string): CatalogProduct | undefined =>
  CATALOG_PRODUCTS.find((item) => item.slug === slug || item.id === slug);

export const getFeaturedProducts = (limit = 8): CatalogProduct[] =>
  CATALOG_PRODUCTS.filter((item) => item.featured)
    .sort((a, b) => (a.popularRank ?? 99) - (b.popularRank ?? 99))
    .slice(0, limit);

export const getRelatedProducts = (product: CatalogProduct, limit = 4): CatalogProduct[] => {
  const sameCategory = CATALOG_PRODUCTS.filter(
    (item) => item.id !== product.id && item.category === product.category,
  );
  const others = CATALOG_PRODUCTS.filter(
    (item) => item.id !== product.id && item.category !== product.category && item.featured,
  );
  return [...sameCategory, ...others].slice(0, limit);
};
