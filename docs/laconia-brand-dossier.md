# Laconio — Brand, Content & Assets Dossier

> **Audit Scope:** Live production portal (`https://laconio.me/` + subdomains `wiki.laconio.me`, `map.laconio.me`, `missaria.laconio.me`, `web3.laconio.me`) and local read-only workspace inspection (`C:\Users\User\.gemini\antigravity\scratch\server-organizer-proto` and `brain/`).  
> **Collected Legacy Assets:** `C:\Users\User\.gemini\antigravity\scratch\laconia-site-proto\public\assets\legacy\`

---

## 1. Brand Identity & Naming

| Attribute | Authentic Value | Notes |
| --- | --- | --- |
| **Official Brand Name** | **Laconio** (`LACONIO` in display hero) | Always use **Laconio** in public UI, metadata, and copyright. Do *not* use "Laconia" in primary headings (`Laconia` / `Локония` / `CRM-локонио` appear only as informal Russian nicknames in local CRM tooling). |
| **Copyright** | `Laconio © 2021–2026` | Active project since 2021. |
| **Genre / Positioning** | **Военно-политический Minecraft** (Military-Political Geopolitics, Nation-Building, Factories, Artillery & Warfare) | Built on Towny + custom warfare, economy, artillery, raids, and transport plugins. |
| **Primary Language** | **Russian (`ru`)** (`<html lang="ru">`) | Live site, Wiki, Rules, and Store are 100% in Russian. |
| **Secondary / Regional Languages** | **Ukrainian (`uk`)** & **English (`en`)** | Payments are natively priced in **Ukrainian Hryvnia (UAH)** via **Monobank** (`1 гривна = 2 лакоина (Ł)`). CRM Laconio defaults to `Europe/Kyiv` and supports `RU / UK / EN`. Offering a `RU / UK / EN` switcher (and `Ł / UAH / USD / EUR` currency display) fits the real audience seamlessly. |
| **Official Monogram Logo** | Geometric symmetrical double-scroll emblem (`Загогулина.svg` → `laconio-logo.svg`) | `viewBox="0 0 1022 1020.33"`, amber-to-orange diagonal linear gradient (`#FFA800` → `#FF7E00`). Identical geometry is embedded in `server-organizer-proto/index.html` with solid `#FF9900`. |

### Official Brand Palette (Current `laconio.me`)

| Role | Hex / Value | Usage on Live Site |
| --- | --- | --- |
| **Primary Brand Accent** | `#FF9900` | Logo fill, IP highlight, CTAs, accordion borders, active hover states, Lakoin highlights, pixel-title drop shadow (`rgba(255, 153, 0, 0.85)`). |
| **Logo Gradient** | `linear-gradient(135deg, #FFA800 0%, #FF7E00 100%)` | Official SVG emblem (`laconio-logo.svg`). |
| **Gold / Tier-1 Accent** | `#FFCA3A` → `#FF9900` / `#FFD875` | #1 Union podium crown, border glow, and badge. |
| **Silver / Tier-2 Accent** | `#E9EDF2` → `#AAB0B8` / `#CFD3D8` | #2 Union podium badge. |
| **Bronze / Tier-3 Accent** | `#F0A763` → `#D1782F` / `#E0863C` | #3 Union podium badge. |
| **Online Status Green** | `#48C774` (toast text `#8FF0B4`) | Pulsing online indicator dot & "скопировано ✓" toast. |
| **Dark Canvas / Surfaces** | `#0E0D0C` (deep obsidian), `#151412` (card bg), `#171615` (panel/box bg), `#1A1815` (podium card), `#1C1A18` (hover) | Dark charcoal-warm palette overlaid on tiled monogram pattern (`bg-pattern-lcn.png`). |
| **Text Hierarchy** | `#FFFFFF` (headings), `#D8D6D3` (lead), `#C5C5C5` (body), `#9A9895` / `#7A7876` (muted/captions) | High-contrast neutral stone grays. |

### Typography (Current vs. Local Ecosystem)
- **Live `laconio.me`**: `Montserrat` (Regular & Bold) for UI/body, custom `Minecraft` pixel font (`minecraft.ttf`) for `LACONIO` display title, `play.laconio.me` IP badge, step numbers (`01`–`04`), and `/donate` commands.
- **Local `server-organizer-proto`**: Uses **`Onest`** (matching `wtmelon.store`) + **`JetBrains Mono`** — strong compatibility when adapting Laconio into the `wtmelon.store` design language!

---

## 2. Server Connection, Technical Specs & Live API

| Parameter | Authentic Value |
| --- | --- |
| **Server IP** | `play.laconio.me` |
| **Default Port** | `25565` (standard Minecraft Java Edition) |
| **Supported Version** | `1.19.4` (Minecraft Java Edition) |
| **Platforms** | **Java Edition** (Bedrock/MCPE is *not* listed as supported on official site or trackers) |
| **Max Player Slots** | `200` (from live API) |
| **Live Status Endpoint** | `GET https://laconio.me/api/server-status` → returns JSON `{"online": 0, "max": 200}` (polled every `20000ms` on live site; supports graceful offline fallback `сервер офлайн`) |
| **In-Game Store Command** | `/donate` |
| **Realms / Maps** | **Laconio** (`https://map.laconio.me`, primary geopolitical world) & **Missaria** (`https://missaria.laconio.me`, naval/airship/transport world documented in Wiki) |

---

## 3. Authentic Copy & Page Content (`https://laconio.me/`)

### Navigation Bar
- Logo → `/`
- `Магазин` → `/donate`
- `Wiki` → `https://wiki.laconio.me`
- `Правила` → `/rules`
- `Карта` → `https://map.laconio.me` (external, new tab)
- Auth button: `Войти` → Discord OAuth (`/auth/login`), logged-in state links to `/dashboard` & `/auth/logout`.
- Hidden/secondary route: `/news` (`Новости — Laconio`, currently empty: *"Пока нет новостей."*).

### Hero Section Copy
- **Kicker:** `Военно-политический Minecraft`
- **Title (H1):** `LACONIO`
- **Subtitle:** `Строй государства. Веди войны. Торгуй, добывай, правь. Целый мир политики и власти — на одной карте.`
- **IP Copy Button:** `IP` | `play.laconio.me` (copies to clipboard with toast `скопировано ✓`)
- **Online Badge:** `<count> онлайн · 1.19.4` (or `сервер офлайн`)
- **Primary CTA:** `Как начать →`

### Features Grid (`Что тебя ждёт` — *"Кастомный контент под военно-политический геймплей"*)
1. **`01` — Шахты и заводы** — *Собственная система добычи и производства ресурсов*
2. **`02` — Огнестрел и техника** — *Кастомное оружие и транспорт для настоящих войн*
3. **`03` — Напитки и картины** — *Уникальный кастомный контент только у нас*
4. **`04` — Государства и войны** — *Основывай нации, заключай союзы, веди захваты*

### Economy Section (`Экономика`)
- **Heading:** `Лакоины — валюта сервера`
- **Body:** `Покупай наборы, привилегии и предметы командой /donate. Зарабатывай торговлей или пополняй в магазине.`
- **CTA:** `Открыть магазин` → `/donate`

### Onboarding Steps (`Как начать играть`)
1. **`01` — Заходи на сервер** — `play.laconio.me, Minecraft 1.19.4`
2. **`02` — Вступай в Discord** — `регистрация, ивенты, переговоры`
3. **`03` — Основывай государство** — `или вступай в существующую нацию`
4. **`04` — Пиши свою историю** — `торгуй, строй, воюй, правь`

### Union / Town Leaderboard (`Рейтинг Союзов — Топ за всё время`)
Live SSR data renders a Top-5 podium (`#4, #2, #1, #3, #5`) using `topTowns` records:
- Fields: `rank`, `town`, `uuid`, `level`, `levelName` (e.g. `Новичок`), `xp`, `xpNext` (`500`), `tasks`, `icon`, `flagUrl` (`https://web3.laconio.me/flags/<uuid>.png`).
- Sample live entries from current season/test state: `[Завод]Филенданк`, `[Нефтевышка]Черноскал`, `[Шахта]Нерокаст`, `[Шахта]Виллагато`, `[Нефтевышка]Мардис`, `[Шахта]Шевелин`, `[Завод]Гренсмот`, `[Шахта]Финстад`. *(Note: Notice how town names reflect the server's industrial geopolitical lore: Заводы, Нефтевышки, Шахты!)*

### Community CTA (`Вступай в сообщество`)
- **Body:** `Регистрация государств, переговоры, конференции и ивенты с призами — всё в нашем Discord.`
- **CTA:** `Discord-сервер` → `https://discord.gg/5rbpPASwxV`

### Official Server Rules (`/rules`)
Four expandable sections containing Rules `1.1` through `10`:
1. **Основные правила для игроков**
   - `1.1.` Игрок, зарегистрировавшийся и играющий на сервере, автоматически соглашается соблюдать правила и обязан с ними ознакомиться.
   - `1.2.` Незнание правил не освобождает от ответственности за исключением ситуаций, определяемых администрацией сервера.
   - `1.3.` Администрация вправе принимать меры по пресечению проблем, не предусмотренных правилами, но негативно влияющих на игровой процесс, с последующим внесением запрета в правила.
   - `1.4.` Администрация может снимать или уменьшать наказания в исключительных ситуациях.
   - `2.` Запрещено использование более одного игрового аккаунта (перманентный бан).
   - `2.1.` Исключение — аккаунты на разных платформах у одного игрока, технические аккаунты администрации и случаи по решению администрации.
2. **Правила игрового чата**
   - `3.` Запрещены оскорбления, провокации, капс, флуд и несогласованная реклама (мут вплоть до нескольких суток или блокировка чата).
   - `4.` Запрещён обман/дезинформация администрации, кроме игровых РП-ситуаций, где админ выступает как обычный игрок (штраф или блокировка).
   - `5.` Запрещены ники, схожие с никами администрации (бан до смены ника при игнорировании просьбы).
   - `6.` Запрещено нецелевое использование `/report` (мут на 15 минут).
3. **Игровые правила: города**
   - `7.` Названия городов и наций допускаются только на кириллице и латинице (удаление при игнорировании предупреждения).
   - `8.` Запрещено окружение чужих городов приватом своего города, кроме случаев тесных границ (деприват границ и штраф).
4. **Игровые правила: прочее**
   - `9.` Запрещены читы, чит-клиенты, ресурс-паки и шейдер-паки для обхода ограничений или превосходства (перманентный бан).
   - `10.` Запрещены дюп предметов, AFK-рыбалка, лаг-машины и механизмы, нарушающие стабильность сервера.

---

## 4. Official Store & Donation Catalog (`https://laconio.me/donate`)

### Currency & Payment Mechanics
- **Server Currency:** **Лакоины (`Ł`)**
- **Official Exchange Rate:** **`1 гривна (UAH) = 2 лакоина (Ł)`** (i.e., `1 Ł = 0.50 UAH`).
- **Live Payment Link:** Monobank Jar — `https://send.monobank.ua/jar/xfS5stcLj`
- **Redemption Rules:**
  1. Перейдите по ссылке оплаты и укажите **правильный игровой ник** в комментарии к платежу.
  2. `1 гривна = 2 лакоина (Ł)`.
  3. Зачисление автоматическое в течение **1 минуты** (при ошибке в нике или инциденте — ручная выдача в течение дня).
  4. Тратить лакоины в игре можно командой `/donate`.

### Category 1: Подписки / Привилегии (3 Tiers)

| Tier | Official Price (`Ł`) | Approx. UAH (`1 UAH = 2 Ł`) | Included Kits | Key Commands & Perks |
| --- | --- | --- | --- | --- |
| **Lite** | **299 Ł** / 30 дней<br>**749 Ł** / 90 дней | ~150 ₴ / 30д<br>~375 ₴ / 90д | `kit Лайт` (КД 30д): ресурсные блоки (слизь, дуб, уголь, обсидиан, железо, алмазы, золото), стол зачарования, книги, 2 панциря шалкера, золотые/чар. яблоки, зачар. железная броня (Prot III/Unb III), алмазные меч/кирка/топор/лопата (Eff III/Sharp III), лук, арбалет, трезубец | `/pweather`, `/ptime`, `/near` (200 бл.), `/position` (координаты любого игрока), `/seen`, `/sethome` (до 5 домов), `/delhome`, `/homes`, виртуальные `/workbench`, `/anvil`, `/cartographytable`, `/stonecutter`, `/loom`, `/ci`, `/disposal`, `/hat`, `/repair` (КД 15 мин), цветные сообщения в чате |
| **Pro** | **599 Ł** / месяц<br>**1499 Ł** / 3 месяца | ~300 ₴ / мес<br>~750 ₴ / 3 мес | `kit Лайт` (КД 30д) + `kit PRO` (КД 30д) | **Все возможности Lite** + `/enderchest` (`/ec`), `/grindstone`, `/ext` (потушить себя), `/suicide`, `/feed` (КД 10 мин), `/heal` (КД 20 мин), `/back` (КД 2ч), **`/tfly` (полёт в границах города для строительства)**, `/tpa` (КД 3 мин), `/tpahere` (КД 10 мин) |
| **Full** | **2699 Ł** — навсегда | ~1350 ₴ (навсегда) | `kit Лайт` (1 раз) + `kit PRO` (1 раз) + `kit Спонсор` (КД 30д) + `kit Various` (КД 15д) | **Все возможности Pro навсегда** + **`/t set mapcolor [цвет]`** (свой цвет города на дин. карте) + **`/n set mapcolor [цвет]`** (свой цвет и границы нации на дин. карте) |

### Category 2: Обычные наборы (10 Kits)

| ID | Name | Price (`Ł`) | Approx. UAH | Authentic Contents Summary |
| --- | --- | --- | --- | --- |
| `mount` | **Наездник** | **75 Ł** | 38 ₴ | 2 яйца призыва лошади, 2 седла, 8 поводков, 4 бирки, 64 яблока, 2 железных конских брони |
| `miner` | **Шахтер** | **89 Ł** | 45 ₴ | Алмазная кирка и лопата, запас железных кирок, зачар. железная броня (Prot III / Aqua Affinity / Respiration I / Unb III), 2×64 баранины, дуб, факелы и расходники (27 слотов) |
| `blacksmith` | **Кузнец** | **99 Ł** | 50 ₴ | 32 угольных блока, 3 наковальни, 8 плавильных печей, 4 точила, 4 стола кузнеца, 4 камнереза, 4×64 железа, 2×64 золота и слитки (15 слотов) |
| `hunter` | **Охотник** | **119 Ł** | 60 ₴ | Зачар. лук (Power II, Unb III), алмазный меч (Sharp III, Unb III), щит (Unb III), зачар. железная броня (Prot III), стрелы и спектральные стрелы, еда, факелы (18 слотов) |
| `mount2` | **Наездник+** | **149 Ł** | 75 ₴ | 6 яиц призыва лошадей, 6 сёдел, 16 поводков, 16 бирок, железная и алмазная конская броня, еда для скакунов (17 слотов) |
| `chemistry` | **Алхимик** | **149 Ł** | 75 ₴ | 6 зельеварок, 2 котла, 4 ведра воды, 64 пузырька, 64 огн. порошка, 8 слёз гаста, 32 адского нароста, 64 маринованных глаза, 32 сгустка магмы и ингредиенты (21 слот) |
| `wizard` | **Чародей** | **149 Ł** | 75 ₴ | 2 стола зачарования, 64 книжные полки, кожа, бумага, 4×64 пузырьков опыта, **9 зачарованных книг** (3× Mending, 3× Unbreaking III, 3× Protection IV) |
| `farmer` | **Фермер** | **149 Ł** | 75 ₴ | 3×64 снопов сена, 16 компостеров, 16 ульев, 16 вёдер, 32 пузырька, все виды семян, какао-бобы, саженцы и сельхоз-ресурсы (33 слота) |
| `engineer` | **Инженер** | **249 Ł** | 125 ₴ | 64 блока слизи, 64 блока мёда, 64 раздатчика, 64 нотных блока, 64 липких и 128 обычных поршней, рычаги, плиты, редстоун-факелы, лампы, компараторы, повторители, рельсы (30 слотов) |
| `warrior` | **Воин** | **299 Ł** | 150 ₴ | **Полный сет зачар. незеритовой брони** (Prot III, Thorns II, Unb III, Resp III, Feather Falling III), щит Unb III, незеритовые меч (Sharp IV, Sweeping Edge III) и топор (Sharp IV), лук (Flame, Power IV), арбалет (Quick Charge III), алмазная конская броня, седло, золотая морковь и расходники (18 слотов) |

### Category 3: Строительные наборы (15 Kits)

| ID | Name | Price (`Ł`) | Approx. UAH | Key Contents |
| --- | --- | --- | --- | --- |
| `wood` | **Древесный** | **75 Ł** | 38 ₴ | 35 стаков брёвен разных пород (тёмный дуб, ель и др.) + алмазный топор (Eff IV, Unb III) |
| `sand` | **Песчаный** | **75 Ł** | 38 ₴ | 27 стаков терракоты, красного и обычного песка/песчаника + алмазные кирка и лопата (Eff IV, Unb III) |
| `ground` | **Почва** | **75 Ł** | 38 ₴ | 35 стаков земли, багрового нилия, дёрна и грунтов + алмазная кирка (Eff IV, Unb III) |
| `flowers` | **Цветочный** | **99 Ł** | 50 ₴ | 21 стак разнообразных цветов для декора городов (тюльпаны, орхидеи, васильки, ландыши и др.) |
| `nether2` | **Адский II** | **99 Ł** | 50 ₴ | 33 стака незерака, почвы душ, базальта и адских пород + алмазные кирка и лопата (Eff IV, Unb III) |
| `wool` | **Шерсть** | **125 Ł** | 63 ₴ | 33 стака разноцветной шерсти для флагов/баннеров и построек + 3× ножницы (Unb III) |
| `ice` | **Ледяной** | **125 Ł** | 63 ₴ | 35 стаков плотного и синего льда (для ледяных магистралей) + алмазная кирка (Eff IV, Unb III) |
| `concrete` | **Бетонный** | **125 Ł** | 63 ₴ | 35 стаков цветного бетона всех оттенков + алмазная кирка (Eff IV, Unb III) |
| `light` | **Световой** | **149 Ł** | 75 ₴ | 28 стаков факелов, светокамня, фонарей и декоративных источников света |
| `prismarine` | **Призмаринновый** | **149 Ł** | 75 ₴ | 27 стаков призмариновых кирпичей, призмарина и морских фонарей + алмазная кирка (Eff IV, Unb III) |
| `bricks` | **Кирпичный** | **149 Ł** | 75 ₴ | 27 стаков строительного кирпича и вариаций + алмазная кирка (Eff IV, Unb III) |
| `nether1` | **Адский I** | **149 Ł** | 75 ₴ | 33 стака багровых и искажённых стеблей, чернита и адского кирпича + алмазные кирка и топор (Eff IV, Unb III) |
| `quartz` | **Кварцевый** | **150 Ł** | 75 ₴ | 27 стаков кварцевых блоков и колонн + алмазная кирка (Eff IV, Unb III) |
| `end` | **Энд** | **150 Ł** | 75 ₴ | 35 стаков пурпура, колонн, эндерняка и стержней Энда + алмазная кирка (Eff IV, Unb III) |
| `obsidian` | **Обсидиан** | **150 Ł** | 75 ₴ | 13 стаков обсидиана + 4 стака плачущего обсидиана (для фортификаций и бункеров) + алмазная кирка (Eff IV, Unb III) |

---

## 5. Official Wiki Mechanics & Ecosystem (`wiki.laconio.me`)

Real custom plugins documented on `https://wiki.laconio.me` (ideal for rich feature cards, gameplay showcase, and FAQ):
- **Artillery** — Кастомные пушки с 3 типами физических снарядов (фугасный — разрушает блоки, зажигательный — поджигает зону, дальнобойный — повышенная дальность и баллистика).
- **Eco** — Автоматический динамический «губернатор» экономики Towny-сервера (`/eco`), сам балансирующий параметры экономики и хранящий историю циклов.
- **Raids** — Осадная система для Towny (`/raid`): объявление рейда на вражеский город, шкала HP цели, процент казны в награду атакующему при победе и штраф защитнику.
- **Trade** — Торговая биржа (`/trade`) с плавающими рыночными ценами (курс падает при массовой продаже и восстанавливается со временем, защита от обвала порогом «распродано»).
- **Wargoals** — Система *casus belli* (`/wargoals menu`) для официального объявления повода к войне между городами и нациями через EventWar.
- **Web3 Bridge** — Мост между Minecraft-сервером и порталами `laconio.me` / `web3.laconio.me` (Discord-логин, живой чат сервер ↔ сайт, RCON, AuthMe, LuckPerms, статистика Towny и Telegram Mini App).
- **Missaria (`missaria.laconio.me`)** — Вторая игровая карта / механики флота и боевой техники: управление кораблём, паруса и ветер, пушки и турели, ремонт, **18 видов транспорта** (Плот, Лодка, Скиф, Галера, Шлюп, Корвет, Фрегат, Линейный корабль, Прам, Брандер, Торговец, Дирижабль, Большой дирижабль, Аэроскиф, Танк, Танкетка, Турель, Лифт).

---

## 6. Official Links & Community Channels

| Channel / Portal | Verified URL | Status / Role |
| --- | --- | --- |
| **Main Website** | `https://laconio.me/` | Live SvelteKit site |
| **Store / Donate** | `https://laconio.me/donate` | 28 products + Monobank payment instructions |
| **Rules** | `https://laconio.me/rules` | 4 categories, Rules 1.1–10 |
| **Wiki** | `https://wiki.laconio.me` | HonKit plugin & Missaria docs (`github.com/FARF12/laconio-wiki`) |
| **Live Map (Laconio)** | `https://map.laconio.me` | Interactive dynamic geopolitical map |
| **Live Map (Missaria)** | `https://missaria.laconio.me` | Interactive Missaria world map |
| **Web3 / Telegram Portal** | `https://web3.laconio.me` | Telegram WebApp & town flags host |
| **Payment Gateway** | `https://send.monobank.ua/jar/xfS5stcLj` | Official Monobank Jar for Lakoin top-ups |
| **Discord Server** | `https://discord.gg/5rbpPASwxV` | Diplomacy, nation registration, negotiations, events & prizes |
| **Telegram Channel** | `https://t.me/laconio` | Official announcements & updates |
| **YouTube Channel** | `https://www.youtube.com/@laconio5433` | Videos & server trailers |
| **Footer Community Badges** | `partner-vpi.jpg` (ВПИ), `partner-tyan.jpg`, `partner-prfks.png` | Displayed in live site footer |

---

## 7. UX & Technical Audit of Current `laconio.me` (What Our Redesign Fixes)

Inspected via headless Chromium at Desktop (`1440×900`, full-page `1440×3200`) and Mobile (`390×844`):
1. **Unreadable Header Login Button:** `button.learn-more .button-text` has `color: #000` over the near-black background, making `"Войти"` nearly invisible until hovered.
2. **Broken Mobile Hero Layout (`390×844`):** Text and action buttons clip off the right edge horizontally due to fixed paddings and missing flex wrapping constraints.
3. **Unwired Homepage CTAs:** Both `"Как начать →"` and `"Discord-сервер"` buttons in `nodes/2.js` have no click handlers bound!
4. **Broken Discord OAuth Redirect:** `/auth/login` currently redirects to `client_id=undefined&redirect_uri=undefined`.
5. **Dated Store UX (`/donate`):** Plain vertical accordion list + raw cyan text link `>>>Задонатить<<<` — no category filters, no interactive product cards, no Lakoin/UAH calculator, no cart/checkout modal with nickname validation.
6. **Heavy Uncompressed Store Assets:** Animated enchanted item GIFs/WEBPs on `/donate` weigh **1.4 MB to 12.2 MB each** (`Enchanted_Book.gif` is 12.2 MB!).

---

## 8. Local Workspace Resources Audit (Strictly Read-Only)

### `C:\Users\User\.gemini\antigravity\scratch\server-organizer-proto`
- **What it is:** Internal staff workspace **CRM Laconio** (`v0.19.0`, `https://github.com/TheCrazyFun/crm-laconio`).
- **Genuine Reusable Brand Assets & Design Alignment:**
  - Confirmed identical official orange Laconio SVG monogram (`#FF9900`, `viewBox="0 0 1022 1021"`).
  - Confirmed design aesthetic affinity: `tokens.css` literally cites **`ClickUp 3.0 × wtmelon.store (Onest) Calm Minimalism`**, using `Onest` + `JetBrains Mono`.
  - Confirmed localization target: `RU / UK / EN` with `UTC+2 Europe/Kyiv` default.
- **DO NOT Copy Into Public Storefront (Internal Prototype Mock Data):**
  - Mock server names (`Laconio Paxmain`, `Laconio Anarchy PvP`, `Laconio Mini-Games`), mock team members (`Алексей Волков`, `Дмитрий Соколов`, etc.), internal dev tickets (`DEV-101`–`DEV-107`), and `CulinaryCore` mock KB articles are CRM demo fixtures — use authentic live `laconio.me` & `wiki.laconio.me` data instead!

### `C:\Users\User\.gemini\antigravity\brain\`
- Quick filename scan confirmed only CRM Laconio UI verification screenshots (`8b017cc5-.../01_laconio_*.png`) — no additional raw brand logo kits or promotional artworks exist locally outside `laconio.me`.

---

## 9. Collected Legacy Assets (`public/assets/legacy/`)

All clean official brand and background files downloaded from `https://laconio.me/images/`:

| File | Path (`public/assets/legacy/...`) | Format | Dimensions | Size | Intended Usage |
| --- | --- | --- | --- | --- | --- |
| `laconio-logo.svg` | `/assets/legacy/laconio-logo.svg` | SVG | `viewBox="0 0 1022 1020.33"` | 2.5 KB | **Primary Official Logo & Favicon** (crisp vector with `#FFA800 → #FF7E00` gradient). |
| `hero-bg.png` | `/assets/legacy/hero-bg.png` | PNG | `1920 × 1017` | 4.46 MB | Authentic live Minecraft shader screenshot (stone pillars & meadow). Reference or fallback; recommend generating a crisp optimized WebP/new hero visual. |
| `bg-pattern-lcn.png` | `/assets/legacy/bg-pattern-lcn.png` | PNG | `2048 × 2048` | 525 KB | Official diagonal tiled dark monogram watermark pattern (subtle low-opacity background texture option). |
| `economy-gold.jpg` | `/assets/legacy/economy-gold.jpg` | JPG | `1280 × 720` | 101 KB | Live site Economy section in-game gold vault screenshot (reference/fallback). |
| `discord-banner-sign.jpg` | `/assets/legacy/discord-banner-sign.jpg` | JPG | `548 × 684` | 45 KB | Live site Discord CTA in-game treaty sign screenshot (reference only — low res for modern hero/banner). |
| `partner-vpi.jpg` | `/assets/legacy/partner-vpi.jpg` | JPG | `604 × 604` | 77 KB | Official footer community partner badge (ВПИ). |
| `partner-tyan.jpg` | `/assets/legacy/partner-tyan.jpg` | JPG | `640 × 640` | 108 KB | Official footer community partner badge. |
| `partner-prfks.png` | `/assets/legacy/partner-prfks.png` | PNG | `710 × 710` | 51 KB | Official footer community partner badge (PRFKS). |

> **Intentionally Excluded:** Legacy animated enchanted item GIF/WEBP icons from `/donate` (`Enchanted_Book.gif` 12.2 MB, `Enchanted_Golden_Apple.gif` 5.4 MB, `Enchanted_Netherite_Chestplate.webp` 2.5 MB, etc.) were excluded to keep bundle size fast and clean.

---

## 10. Recommended Custom Visual Assets (To Match `wtmelon.store` Quality)

To elevate Laconio from its current dark flat layout to **`wtmelon.store` flagship quality** while preserving authentic Laconio identity (`#FF9900` amber-orange + geopolitical/military-industrial Minecraft theme), we recommend generating or crafting the following cohesive 3D/isometric visual suite:

1. **Hero Key Visual (16:9 / Floating Transparent Render):**
   - Dramatic stylized 3D Minecraft geopolitical diorama: a fortified industrial citadel with an orange-and-gold Laconio banner, brass artillery cannon, steampunk airship (Missaria nod), and warm amber volumetric sunset lighting matching `#FF9900` accents.
2. **Subscription Tier Emblems (`Lite`, `Pro`, `Full` — 3 Square/Badge Renders):**
   - **Lite (299 Ł):** Polished iron & amber-trimmed Minecraft compass/shield emblem with emerald/warm highlights.
   - **Pro (599 Ł):** Radiant diamond-and-amber winged crest (referencing `/tfly` city flight) with subtle violet/amber refraction.
   - **Full (2699 Ł — Forever):** Imperial netherite & molten-gold sovereign crown with Laconio geometric filigree and dynamic map banner aura.
3. **Lakoin (`Ł`) Currency Art:**
   - Glossy 3D minted gold-amber coin render engraved with the **Laconio monogram / `Ł` symbol** (for the Lakoin top-up cards, calculator widget, and Economy section).
4. **Top Featured Kit 3D Renders (for Store Cards):**
   - **Воин (299 Ł):** Glowing enchanted netherite armor & sword bust on a clean studio pedestal.
   - **Инженер (249 Ł):** Stylized isometric redstone/piston/factory gear cluster.
   - **Чародей (149 Ł):** Floating arcane enchanting table with glowing amber-purple runes.
   - **Алхимик (149 Ł):** Glowing brewing stand & crystalline potions.
   - **Строительный блок-сет (Building Kits):** Clean isometric stacked architectural blocks (quartz, prismarine, obsidian, concrete) with an enchanted diamond pickaxe.
5. **Gameplay / Feature Showcase Art (Optional 4-Card Icons or Mini-Dioramas):**
   - Custom cohesive isometric renders for **Шахты и заводы**, **Огнестрел и артиллерия**, **Корабли и дирижабли (Missaria)**, and **Государства и осады (Towny/Raids)**.
