export interface ServerInfo {
  name: string;
  displayName: string;
  ip: string;
  port: number;
  version: string;
  platform: string;
  maxPlayers: number;
  foundedYear: number;
  copyright: string;
  currencyName: string;
  currencySymbol: string;
  exchangeRate: number;
  statusApiUrl: string;
  donateCommand: string;
  monobankUrl: string;
  discordUrl: string;
  telegramUrl: string;
  youtubeUrl: string;
  wikiUrl: string;
  mapUrl: string;
  missariaMapUrl: string;
  web3Url: string;
}

export interface ComparisonRow {
  id: string;
  feature: string;
  laconio: string;
  others: string;
  highlight?: boolean;
}

export interface OnboardingStep {
  number: string;
  title: string;
  description: string;
  detail: string;
  actionLabel?: string;
  actionHref?: string;
}

export interface GameplaySystem {
  id: string;
  number: string;
  title: string;
  kicker: string;
  description: string;
  highlights: string[];
  image: string;
  tint: string;
  wikiUrl: string;
}

export interface UnionLeaderboardEntry {
  rank: number;
  town: string;
  specialization: 'Завод' | 'Нефтевышка' | 'Шахта';
  shortName: string;
  tier: 'gold' | 'silver' | 'bronze' | 'default';
  level: number;
  levelName: string;
  xp: number;
  xpNext: number;
  accent: string;
}

export interface RealmCard {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  stats: string;
  mapUrl: string;
  wikiUrl: string;
  tint: string;
  image: string;
}

export interface PartnerCommunity {
  id: string;
  name: string;
  role: string;
  image: string;
  tint: string;
  href: string;
}

export interface CommunityReview {
  id: string;
  author: string;
  role: string;
  source: 'Discord' | 'Telegram';
  rating: number;
  text: string;
  tag: string;
  column: 0 | 1 | 2;
}

export interface ScaleMetricBar {
  id: string;
  label: string;
  value: number;
  unit?: string;
  caption: string;
  variant: 'brand' | 'muted';
}

export const SERVER_INFO: ServerInfo = {
  name: 'Laconio',
  displayName: 'LACONIO',
  ip: 'play.laconio.me',
  port: 25565,
  version: '1.19.4',
  platform: 'Java Edition',
  maxPlayers: 200,
  foundedYear: 2021,
  copyright: 'Laconio © 2021–2026',
  currencyName: 'Лакоины',
  currencySymbol: 'Ł',
  exchangeRate: 2,
  statusApiUrl: 'https://laconio.me/api/server-status',
  donateCommand: '/donate',
  monobankUrl: 'https://send.monobank.ua/jar/xfS5stcLj',
  discordUrl: 'https://discord.gg/5rbpPASwxV',
  telegramUrl: 'https://t.me/laconio',
  youtubeUrl: 'https://www.youtube.com/@laconio5433',
  wikiUrl: 'https://wiki.laconio.me',
  mapUrl: 'https://map.laconio.me',
  missariaMapUrl: 'https://missaria.laconio.me',
  web3Url: 'https://web3.laconio.me',
};

export const SCALE_COMPARISON_BARS: ScaleMetricBar[] = [
  {
    id: 'laconio-catalog',
    label: 'Laconio',
    value: 32,
    caption: 'Позиций в магазине: 3 подписки, 10 китов, 15 стройнаборов и лакоины',
    variant: 'brand',
  },
  {
    id: 'typical-server',
    label: 'Обычные сервера',
    value: 5,
    caption: 'Однотипных Pay-to-Win привилегий без прозрачного состава',
    variant: 'muted',
  },
];

export const BENTO_STATS = [
  {
    id: 'catalog-items',
    value: '32',
    label: 'товара в магазине',
    sublabel: 'Прозрачный состав каждого набора',
  },
  {
    id: 'missaria-craft',
    value: '18',
    label: 'видов техники и флота',
    sublabel: 'От плота и корвета до дирижабля и танка',
  },
  {
    id: 'custom-plugins',
    value: '6+',
    label: 'самописных систем',
    sublabel: 'Artillery, Eco, Raids, Trade, Wargoals, Web3',
  },
  {
    id: 'years-online',
    value: '2021',
    label: 'год основания проекта',
    sublabel: '5 лет живой геополитической истории',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    id: 'no-p2w',
    feature: 'Честный баланс без Pay-to-Win',
    laconio: 'Привилегии дают комфорт (/tfly только в городе), лакоины можно заработать торговлей',
    others: 'Креатив, бессмертие и имбалансные мечи за донат',
    highlight: true,
  },
  {
    id: 'custom-warfare',
    feature: 'Артиллерия, флот и осады',
    laconio: '3 типа снарядов Artillery, 18 видов кораблей/дирижаблей/танков Missaria, осадные /raid',
    others: 'Стандартное ванильное PvP без техники',
  },
  {
    id: 'living-economy',
    feature: 'Живая рыночная экономика',
    laconio: 'Динамический «губернатор» /eco и биржа /trade с плавающими курсами ресурсов',
    others: 'Сломанная экономика со статичным админ-шопом',
  },
  {
    id: 'diplomacy',
    feature: 'Настоящая дипломатия и casus belli',
    laconio: 'Система поводов к войне /wargoals, регистрация государств и конференции в Discord',
    others: 'Хаотичный гриф без правил и политической логики',
  },
  {
    id: 'delivery',
    feature: 'Мгновенная выдача лакоинов',
    laconio: 'Автозачисление по нику за 1 минуту через Monobank (1 ₴ = 2 Ł) и меню /donate',
    others: 'Ручная выдача через админа с ожиданием по несколько часов',
    highlight: true,
  },
  {
    id: 'maps-wiki',
    feature: 'Две динамические карты и открытая Wiki',
    laconio: 'Живые карты map.laconio.me и missaria.laconio.me + подробная wiki.laconio.me',
    others: 'Нет карты границ и документации по механикам',
  },
  {
    id: 'web3-bridge',
    feature: 'Связка с Discord и Telegram',
    laconio: 'Web3 Bridge: живой чат сервер ↔ портал, уведомления и рейтинг союзов',
    others: 'Разрозненные чаты без интеграции с игрой',
  },
  {
    id: 'longevity',
    feature: 'История и стабильность',
    laconio: 'Развиваемся с 2021 года, открытые правила 1.1–10 и активная модерация',
    others: 'Сервера-однодневки, закрывающиеся через месяц',
  },
];

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    number: '01',
    title: 'Заходи на сервер',
    description: 'play.laconio.me · Minecraft Java 1.19.4',
    detail: 'Скопируй IP в один клик, запускай Java Edition 1.19.4 и подключайся без обязательных модов.',
    actionLabel: 'Скопировать IP',
  },
  {
    number: '02',
    title: 'Вступай в Discord',
    description: 'Регистрация, ивенты и переговоры',
    detail: 'В официальном Discord проходят дипломатические конференции, регистрация государств и розыгрыши.',
    actionLabel: 'Открыть Discord',
    actionHref: 'https://discord.gg/5rbpPASwxV',
  },
  {
    number: '03',
    title: 'Основывай государство',
    description: 'Или вступай в существующую нацию',
    detail: 'Выбери точку на карте map.laconio.me, строй шахты и заводы или присоединяйся к сильному союзу.',
    actionLabel: 'Смотреть карту',
    actionHref: 'https://map.laconio.me',
  },
  {
    number: '04',
    title: 'Пиши свою историю',
    description: 'Торгуй, строй, воюй, правь',
    detail: 'Выводи ресурсы на биржу /trade, стройте флот Missaria, объявляйте поводы к войне /wargoals и побеждайте.',
    actionLabel: 'Читать Wiki',
    actionHref: 'https://wiki.laconio.me',
  },
];

export const GAMEPLAY_SYSTEMS: GameplaySystem[] = [
  {
    id: 'factories',
    number: '01',
    title: 'Шахты, заводы и биржа',
    kicker: 'Экономика · Eco & Trade',
    description:
      'Собственная система добычи и переработки ресурсов под контролем динамического «губернатора» /eco и живой биржи /trade с плавающими рыночными курсами.',
    highlights: [
      'Промышленные города: Заводы, Шахты и Нефтевышки',
      'Плавающий курс на бирже /trade с защитой от обвала рынка',
      'Автоматический баланс экономики без ручных вайпов',
    ],
    image: './assets/generated/system-factories.png',
    tint: '#F59E0B',
    wikiUrl: 'https://wiki.laconio.me/pages/laconio/eco.html',
  },
  {
    id: 'artillery',
    number: '02',
    title: 'Огнестрел и артиллерия',
    kicker: 'Война · Artillery',
    description:
      'Кастомные пушки с физическими снарядами разной баллистики: фугасные разрушают укрепления, зажигательные поджигают позиции, дальнобойные бьют через линии фронта.',
    highlights: [
      '3 типа физических боеприпасов с расчётом скорости и гравитации',
      'Кастомное стрелковое оружие для настоящих боевых действий',
      'Инженерные укрепления из обсидиана и бастионов',
    ],
    image: './assets/generated/system-artillery.png',
    tint: '#EA580C',
    wikiUrl: 'https://wiki.laconio.me/pages/laconio/artillery.html',
  },
  {
    id: 'missaria',
    number: '03',
    title: 'Флот, дирижабли и техника',
    kicker: 'Транспорт · Missaria',
    description:
      '18 видов управляемого транспорта с механикой парусов, ветра, пушек, турелей и полевого ремонта — от быстрого скифа и фрегата до линейного корабля, дирижабля и танка.',
    highlights: [
      'Морской флот: Плот, Скиф, Галера, Шлюп, Корвет, Фрегат, Линейный корабль',
      'Небесные силы: Дирижабль, Большой дирижабль, Аэроскиф',
      'Наземная бронетехника: Танк, Танкетка, Брандер, Турели',
    ],
    image: './assets/generated/system-missaria.png',
    tint: '#0EA5E9',
    wikiUrl: 'https://wiki.laconio.me/pages/missaria/transport.html',
  },
  {
    id: 'nations',
    number: '04',
    title: 'Государства, союзы и осады',
    kicker: 'Геополитика · Raids & Wargoals',
    description:
      'Основывай нации, выдвигай формальные поводы к войне (/wargoals), запускай осадные рейды (/raid) с HP-шкалой города и борись за казну и место в Рейтинге Союзов.',
    highlights: [
      'Система casus belli (/wargoals) через EventWar',
      'Осады городов (/raid) с тикающей шкалой HP и наградой из казны',
      'Кастомные напитки, картины и Web3-мост с Discord и Telegram',
    ],
    image: './assets/generated/system-nations.png',
    tint: '#019249',
    wikiUrl: 'https://wiki.laconio.me/pages/laconio/raids.html',
  },
];

export const UNION_LEADERBOARD: UnionLeaderboardEntry[] = [
  {
    rank: 1,
    town: '[Завод]Филенданк',
    specialization: 'Завод',
    shortName: 'Филенданк',
    tier: 'gold',
    level: 1,
    levelName: 'Новичок',
    xp: 0,
    xpNext: 500,
    accent: '#FFCA3A',
  },
  {
    rank: 2,
    town: '[Нефтевышка]Черноскал',
    specialization: 'Нефтевышка',
    shortName: 'Черноскал',
    tier: 'silver',
    level: 1,
    levelName: 'Новичок',
    xp: 0,
    xpNext: 500,
    accent: '#CFD3D8',
  },
  {
    rank: 3,
    town: '[Шахта]Нерокаст',
    specialization: 'Шахта',
    shortName: 'Нерокаст',
    tier: 'bronze',
    level: 1,
    levelName: 'Новичок',
    xp: 0,
    xpNext: 500,
    accent: '#E0863C',
  },
  {
    rank: 4,
    town: '[Шахта]Виллагато',
    specialization: 'Шахта',
    shortName: 'Виллагато',
    tier: 'default',
    level: 1,
    levelName: 'Новичок',
    xp: 0,
    xpNext: 500,
    accent: '#8A8885',
  },
  {
    rank: 5,
    town: '[Нефтевышка]Мардис',
    specialization: 'Нефтевышка',
    shortName: 'Мардис',
    tier: 'default',
    level: 1,
    levelName: 'Новичок',
    xp: 0,
    xpNext: 500,
    accent: '#8A8885',
  },
];

export const REALM_CARDS: RealmCard[] = [
  {
    id: 'realm-laconio',
    name: 'Мир Laconio',
    badge: 'Основная карта',
    tagline: 'Геополитика, заводы, артиллерия и союзы',
    description:
      'Живая интерактивная карта государств, границ наций, промышленных узлов (Заводы, Шахты, Нефтевышки) и театров военных действий.',
    stats: 'Towny · Artillery · Raids · Trade',
    mapUrl: 'https://map.laconio.me',
    wikiUrl: 'https://wiki.laconio.me/pages/laconio/wargoals.html',
    tint: '#FF7E00',
    image: './assets/generated/system-nations.png',
  },
  {
    id: 'realm-missaria',
    name: 'Мир Missaria',
    badge: 'Флот и небо',
    tagline: '18 видов кораблей, дирижаблей и бронетехники',
    description:
      'Морские и воздушные сражения с физикой ветра, парусами, бортовыми пушками, турелями и полевым ремонтом судов.',
    stats: '18 видов техники · Паруса · Турели',
    mapUrl: 'https://missaria.laconio.me',
    wikiUrl: 'https://wiki.laconio.me/pages/missaria/transport.html',
    tint: '#0EA5E9',
    image: './assets/generated/system-missaria.png',
  },
];

export const PARTNER_COMMUNITIES: PartnerCommunity[] = [
  {
    id: 'partner-vpi',
    name: 'ВПИ Сообщество',
    role: 'Военно-политический партнёр',
    image: './assets/legacy/partner-vpi.jpg',
    tint: '#10B981',
    href: 'https://discord.gg/5rbpPASwxV',
  },
  {
    id: 'partner-tyan',
    name: 'Комьюнити-партнёр',
    role: 'Ивенты и творчество',
    image: './assets/legacy/partner-tyan.jpg',
    tint: '#8B5CF6',
    href: 'https://t.me/laconio',
  },
  {
    id: 'partner-prfks',
    name: 'PRFKS',
    role: 'Дружественный проект',
    image: './assets/legacy/partner-prfks.png',
    tint: '#F59E0B',
    href: 'https://discord.gg/5rbpPASwxV',
  },
];

export const COMMUNITY_REVIEWS: CommunityReview[] = [
  {
    id: 'rev-1',
    author: 'Korsar_UA',
    role: 'Капитан корвета · Missaria',
    source: 'Discord',
    rating: 5,
    text: 'Механика парусов и ветра на Missaria — просто пушка. Вчера тремя корветами и одним дирижаблем отбили торговый конвой, адреналин нереальный.',
    tag: 'Missaria · Флот',
    column: 0,
  },
  {
    id: 'rev-2',
    author: 'Valkor',
    role: 'Мэр промышленного города',
    source: 'Telegram',
    rating: 5,
    text: 'Взял Pro на 3 месяца ради /tfly — строили крепость и завод в три раза быстрее. Лакоины через Монобанк пришли реально секунд за 40.',
    tag: 'Подписка Pro',
    column: 0,
  },
  {
    id: 'rev-3',
    author: 'Miron_99',
    role: 'Артиллерист союза',
    source: 'Discord',
    rating: 5,
    text: 'Наконец-то ВПИ, где осада — это не просто беготня с мечами, а расчёт баллистики фугасных снарядов Artillery и нормальная система /raid с HP города.',
    tag: 'Artillery & Raids',
    column: 0,
  },
  {
    id: 'rev-4',
    author: 'Svyatogor',
    role: 'Министр финансов нации',
    source: 'Discord',
    rating: 5,
    text: 'Биржа /trade с плавающими курсами и автоматический /eco реально держат рынок в тонусе. Можно честно фармить лакоины торговлей без доната.',
    tag: 'Экономика /trade',
    column: 0,
  },
  {
    id: 'rev-5',
    author: 'Nika_Build',
    role: 'Архитектор столицы',
    source: 'Telegram',
    rating: 5,
    text: 'Строительные наборы «Кварцевый» и «Призмаринновый» сэкономили кучу вечеров на фарме блоков. Купила через /donate и сразу закончила набережную.',
    tag: 'Строй-наборы',
    column: 1,
  },
  {
    id: 'rev-6',
    author: 'Dante_Kiev',
    role: 'Глава нации · Full',
    source: 'Discord',
    rating: 5,
    text: 'Взял Full навсегда ещё в прошлом году — перекрасил границы нашей державы на map.laconio.me через /n set mapcolor, выглядит максимально статусно.',
    tag: 'Подписка Full',
    column: 1,
  },
  {
    id: 'rev-7',
    author: 'Rostik_Eng',
    role: 'Инженер редстоуна',
    source: 'Discord',
    rating: 5,
    text: 'Набор Инженер за 249 Ł окупается с первой же схемы: 30 слотов поршней, слизи, мёда и раздатчиков. Поставил линию переработки за один вечер.',
    tag: 'Набор Инженер',
    column: 1,
  },
  {
    id: 'rev-8',
    author: 'Lera_V',
    role: 'Дипломат союза',
    source: 'Telegram',
    rating: 5,
    text: 'Очень нравится, что войны идут по правилам /wargoals, а в Discord реально проходят мирные конференции и переговоры. Комьюнити взрослое и адекватное.',
    tag: 'Wargoals & Discord',
    column: 1,
  },
  {
    id: 'rev-9',
    author: 'BunkerMan',
    role: 'Фортификатор',
    source: 'Discord',
    rating: 5,
    text: 'Перед осадой скинулись городом на два набора «Обсидиан» — 26 стаков обсидиана спасли нашу казну от вражеской батареи. Никакого Pay-to-Win, чистая тактика.',
    tag: 'Набор Обсидиан',
    column: 2,
  },
  {
    id: 'rev-10',
    author: 'TimurPlay',
    role: 'Игрок с 2022 года',
    source: 'Telegram',
    rating: 5,
    text: 'Ошибочно указал лишнюю букву в нике при переводе на банку — написал в Discord, админы всё проверили и выдали лакоины в тот же день. Респект за отношение.',
    tag: 'Поддержка',
    column: 2,
  },
  {
    id: 'rev-11',
    author: 'Alchem_X',
    role: 'Зельевар гарнизона',
    source: 'Discord',
    rating: 5,
    text: 'Кастомные напитки и картины в тавернах добавляют атмосферы, а набор «Алхимик» закрывает потребность всего гарнизона в зельях на неделю боёв.',
    tag: 'Набор Алхимик',
    column: 2,
  },
  {
    id: 'rev-12',
    author: 'Nord_Wolf',
    role: 'Новичок сезона',
    source: 'Discord',
    rating: 5,
    text: 'Зашёл на 1.19.4 вообще без модов, открыл wiki.laconio.me — всё расписано по полочкам. За два дня уже построили шахту и вошли в союз.',
    tag: 'Старт на 1.19.4',
    column: 2,
  },
];
