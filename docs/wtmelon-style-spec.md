# WaterMelon (`wtmelon.store/ua-uk`) — UI/UX & Design System Specification

> **Source audited:** `https://wtmelon.store/ua-uk` (plus `/catalog`, `/product/spotify`, `/cart`, `/faq`)  
> **Viewports inspected:** Desktop `1440×900` (Light & Dark modes) and Mobile `390×844` (`2×` DPR)  
> **Extraction method:** Live headless Chromium DOM, computed-style, and production CSS bundle inspection  
> **Target use:** Visual, structural, and interactive reference blueprint for the **Laconia Minecraft Server** web prototype (`laconia-site-proto`).

---

## 1. Visual Philosophy & Core Aesthetic

`wtmelon.store` rejects generic dark-neon e-commerce tropes in favor of **warm editorial commerce** paired with **high-contrast tactile micro-interactions**:

1. **Warm Paper & Deep Ink Default (with first-class Dark Mode):** Instead of sterile `#FFFFFF`, the light canvas uses warm paper cream (`#FFFEFA`) paired with rich charcoal ink (`#171715`). A one-click header toggle switches seamlessly into deep obsidian dark mode (`oklch(14.5% 0 0)` / `#0A0A0A`) with elevated graphite surfaces (`oklch(20.5% 0 0)`).
2. **Dual Signature Accents (Red + Emerald):** Energetic crimson (`#FC2836` display / `#C4122C` accessible action) drives hero emphasis, discounts, and primary CTAs, balanced by trustworthy forest/emerald green (`#019249` / `#006E37`) for secondary actions, savings, active availability, verification checkmarks, and focus rings.
3. **Detached Floating Glass Islands (Header):** Rather than a single flat navbar bar, every header control (brand mark, dropdown pills, search bar, theme toggle, cart pill, dark login pill) floats as an independent frosted-glass island (`backdrop-filter: blur(18px) saturate(145%)`) with crisp inner specular highlights (`inset 0 1px 0 rgba(255,255,255,0.78)`).
4. **Editorial Display Typography:** Built exclusively around the variable geometric sans-serif **`Onest`** (weights `100–900`) with ultra-tight negative letter-spacing (`-0.055em` to `-0.06em`) and compressed line-height (`0.98–1.02`) on display headings, contrasted with clean `tabular-nums` pricing and `ui-monospace` accents on the thermal checkout receipt.
5. **Borderless Ambient-Glow Product Tiles:** Catalog cards omit heavy card frames. Instead, each product features a `4:3` rounded visual tile (`rounded-2xl` / `20px–24px`) filled with a soft pastel radial aura sampled from the item's own icon color, overlaid with micro frosted-glass status/delivery/discount pills and a hover-reveal pill CTA.
6. **Playful Signature Set-Pieces:** Orbital rotating icon ring in the Hero, dot-matrix halftone manifesto headline, bento-mosaic tile frame around big catalog counters, staggered overlapping showcase cards, 3-column vertical review marquee with fade masks, and a **tactile thermal paper receipt printer** in the Checkout flow.

---

## 2. Exact Design Tokens

### 2.1 Color Palette (Light Mode `:root` & Dark Mode `.dark`)

| Semantic Token | Light Mode Value | Approx Hex / RGB | Dark Mode Value (`.dark`) | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `--background` / `--wm-cream` / `--wm-paper` | `#fffefa` | `rgb(255, 254, 250)` | `oklch(14.5% 0 0)` (`#0a0a0a`) | Page canvas, default section background |
| `--foreground` / `--wm-ink` | `#171715` | `rgb(23, 23, 21)` | `oklch(98.5% 0 0)` (`#fafafa`) | Primary headings, ink text, dark CTA pills |
| `--card` | `oklch(100% 0 0)` | `#ffffff` | `oklch(20.5% 0 0)` (`#171717`) | Elevated cards, comparison panel, configurator |
| `--popover` | `oklch(100% 0 0)` | `#ffffff` | `var(--card)` (`#171717`) | Dropdown menus, language switcher, tooltips |
| `--secondary` / `--muted` | `oklch(97% 0 0)` | `#f5f5f5` | `oklch(26.9% 0 0)` (`#262626`) | Soft tiles, icon wells, secondary buttons, tabs list |
| `--muted-foreground` | `oklch(55.6% 0 0)` | `#737373` | `oklch(70.8% 0 0)` (`#a3a3a3`) | Descriptions, helper copy, strikethrough prices |
| `--border` / `--input` | `oklch(92.2% 0 0)` | `#e5e5e5` | `oklch(100% 0 0 / 0.10)` (border) / `0.15` (input) | Hairlines, card borders, input strokes |
| `--wm-red` / `--primary` | `#fc2836` | `rgb(252, 40, 54)` | `#fc2836` (display accent) / `oklch(92.2% 0 0)` (shadcn primary) | Hero 2nd line, red full-bleed CTA banner, 5-star icons, timeline dots, active FAQ close circle |
| `--wm-red-action` | `#c4122c` | `rgb(196, 18, 44)` | `#c4122c` | High-contrast AA/AAA red CTA pills (`Каталог`, `Переглянути каталог`) |
| `--wm-red-dark` | `#d70e20` | `rgb(215, 14, 32)` | `#d70e20` | Hover/emphasis red |
| `--wm-green` / `--ring` | `#019249` | `rgb(1, 146, 73)` | `#019249` (`#6ee7b7` inside dark cabinet) | Focus rings, savings numbers, positive checkmarks, active facet checkboxes, cart wizard active step |
| `--wm-green-dark` | `#006e37` | `rgb(0, 110, 55)` | `#006e37` | Secondary hero CTA pill (`Як це працює`), cart count badge, review avatar circles |
| `--wm-pith` | `#f2f0cf` | `rgb(242, 240, 207)` | `var(--muted)` | Warm tinted link text (`#f2f0cf/75`) & social icon strokes inside dark `#171715` footer |
| `--destructive` | `oklch(57.7% .245 27.325)` | `#dc2626` | `oklch(70.4% .191 22.216)` | Sale callouts, excluded filters, danger states |
| Status — Warning / Pending | `#d48a10` / `#8a5700` | Amber tint bg + dark amber ink | `#f9c572` | `Передзамовлення`, `Частково доступний` pills |
| Status — Info / Auto-delivery | `#2c82c9` | Sky-blue tint bg + deep blue ink | `#38bdf8` | `Автовидача` / `Telegram` badges |
| Status — Violet / Manager | `#7c3aed` | Soft lavender tint bg + violet ink | `#c4b5fd` | `Менеджер` delivery pill |

> **Laconia Brand Adaptation Note:** When adapting for Laconia, keep the exact neutral architecture (`--background`, `--foreground`, `--card`, `--muted`, `--border`, glass formulas, and typography scale) and swap `--wm-red` / `--wm-red-action` / `--wm-green` / `--wm-green-dark` for Laconia's authentic brand accent pair from `docs/laconia-brand-dossier.md` while keeping the **exact same contrast ratios** (vibrant display accent + darker accessible button accent + complementary secondary accent).

### 2.2 Surface Glassmorphism & Elevation Tokens

#### Floating Header Glass (`.wm-nav-glass`)
```css
/* Light Mode */
.wm-nav-glass {
  border: 1px solid color-mix(in srgb, var(--wm-ink) 16%, transparent);
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--wm-paper) 90%, transparent),
    color-mix(in srgb, var(--wm-paper) 72%, transparent)
  );
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.78),
    inset 0 -1px 0 color-mix(in srgb, var(--wm-ink) 6%, transparent),
    0 14px 34px -24px color-mix(in srgb, var(--wm-ink) 72%, transparent);
  -webkit-backdrop-filter: blur(18px) saturate(145%);
  backdrop-filter: blur(18px) saturate(145%);
}
.wm-nav-glass:hover {
  border-color: color-mix(in srgb, var(--wm-ink) 24%, transparent);
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--wm-paper) 97%, transparent),
    color-mix(in srgb, var(--wm-paper) 86%, transparent)
  );
}

/* Dark Mode */
.dark .wm-nav-glass {
  background: linear-gradient(135deg, rgba(17, 17, 15, 0.88), rgba(9, 9, 8, 0.74));
  border-color: rgba(255, 255, 255, 0.22);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.15),
    inset 0 -1px 0 rgba(0, 0, 0, 0.30),
    0 16px 38px -24px rgba(0, 0, 0, 0.78);
}
.dark .wm-nav-glass:hover {
  background: linear-gradient(135deg, rgba(32, 32, 29, 0.92), rgba(16, 16, 14, 0.82));
  border-color: rgba(255, 255, 255, 0.32);
}

/* Brand pill stays bright cream in both modes for crisp logo legibility */
.wm-nav-glass--brand,
.dark .wm-nav-glass--brand {
  background: linear-gradient(135deg, rgba(255, 254, 250, 0.96), rgba(255, 254, 250, 0.84));
}
```

#### Shadows & Surfaces
- **Soft Card Shadow (SaaS Showcase / Comparison Card):** `0 18px 45px -24px rgba(23, 23, 21, 0.18)`
- **Floating Popover / Language Dock:** `0 8px 24px -12px rgba(0, 0, 0, 0.30)`
- **Floating Cookie / Modal Card:** `0 16px 50px rgba(0, 0, 0, 0.19)`
- **Thermal Receipt Edge Drop Shadow:** `filter: drop-shadow(0 5px 5px rgba(0, 0, 0, 0.09))`

---

## 3. Typography System

### 3.1 Font Stack
- **Primary Variable Font:** **`Onest`** (Google Fonts: `Onest:wght@100..900` — full Cyrillic + Ukrainian + Latin support!)
  - Fallback metric-adjusted stack: `'Onest', system-ui, -apple-system, sans-serif`
- **Receipt / Code / Server IP Monospace:** `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`

### 3.2 Type Scale & Tracking (Exact Computed Values)

| Role | Desktop Size | Mobile Size | Weight | Line Height | Letter Spacing | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | `clamp(3rem, 4.45vw, 5.25rem)` (~`64px` at 1440w) | `clamp(2rem, 9.5vw, 2.8rem)` (`37–44px`) | `650` | `1.01` | `-0.058em` (`-3.7px`) | Two stacked lines; 2nd line in accent color |
| **Section Display H2 (Large)** | `60px` (`text-6xl`) | `36px` (`text-4xl`) | `600` | `0.98` (`58.8px`) | `-0.055em` (`-3.3px`) | `text-wrap: balance` |
| **Section Display H2 (Medium)** | `48px` (`text-5xl`) | `36px` (`text-4xl`) | `600` | `1.02` (`49px`) | `-0.05em` (`-2.4px`) | Partners, Reviews |
| **CTA Banner H2** | `60px` (`text-6xl`) | `36px` (`text-4xl`) | `600` | `1.0` (`60px`) | `-0.06em` (`-3.6px`) | Pure white on accent bg |
| **Eyebrow / Kicker** | `11px–12px` | `11px` | `700` | `1.3` | `+0.14em` to `+0.18em` | UPPERCASE in accent red or green (`МАСШТАБ ВИБОРУ`, `ЯК ЦЕ ПРАЦЮЄ`) |
| **Card / Step Heading H3** | `18px` (`text-lg`) | `16px–18px` | `600` | `1.55` (`28px`) | `-0.02em` or `0` | Steps, footer column titles |
| **Product Title (Catalog)** | `14px–15px` | `14px` | `500–650` | `1.35` (`20px`) | `0` | Crisp, concise below tile |
| **Product Title (Detail H1)** | `clamp(2.5rem, 8cqi, 3.5rem)` (~`56px`) | `32px–40px` | `600` | `1.0` | `-0.025em` | Paired inline with square logo (`--identity-size`) |
| **Hero Lead Paragraph** | `clamp(1rem, 1.35vw, 1.17rem)` (`~18.7px`) | `16px` | `400` | `1.55` | `0` | `max-width: 600px`, `color-mix(ink 78%)`, `text-wrap: balance` |
| **Body Copy** | `14px–16px` | `14px–16px` | `400` | `1.5–1.6` | `0` | Inputs on mobile always `>= 16px` to prevent iOS zoom |
| **Nav Pill Label** | `14px` | `14px` | `600` | `20px` | `-0.025em` (`-0.35px`) | `whitespace-nowrap` |
| **CTA Pill Button** | `15.2px` (`0.95rem`) / `14px` | `15px` | `650–720` | `1.0` | `0` | Generous height (`48–56px`) |
| **Numeric Prices & Stats** | `16px–36px` (Prices) / `56px–72px` (KPIs) | `14px–24px` | `650–700` | `1.1–1.25` | `-0.03em` | **Always `font-variant-numeric: tabular-nums`** |
| **Micro Badges / Chips** | `11px–12px` | `10px–11px` | `550–650` | `1.2` | `0` | Pill radius (`999px`) |

---

## 4. Layout, Spacing, Radii & Grid System

### 4.1 Container & Breakpoints
- **Max Content Width:** `1376px–1440px` (`px-4` mobile `16px`, `sm:px-6` `24px`, `lg:px-8` `32px`, `max-w-[1440px]` / `1320px` inner showcases).
- **Section Vertical Rhythm:** Generous editorial breathing room: `py-16` (`64px`) on mobile, `sm:py-20` (`80px`), `lg:py-28` (`112px`).
- **Key Breakpoints:**
  - `< 640px` (`sm`): Single-column / 2-col compact catalog grid, stacked hero CTAs (`<= 410px`), collapsible filter drawer.
  - `< 768px` (`md`): Mobile 3-slot header (`[Brand] [Search flex-1] [Menu 48×48]`).
  - `< 1024px` (`lg`): Catalog sidebar collapses above grid (`1fr`), footer links 2×2 grid.
  - `< 1280px` (`xl`): Desktop nav dropdown buttons collapse into hamburger drawer (`navigation-7_desktopLinks` hidden).
  - `>= 1280px`: Full desktop floating-island header + 4-column catalog grid (`xl:grid-cols-4`, or 3-col alongside `240px` filter sidebar at `1440px`).

### 4.2 Border Radius Hierarchy (`--radius: 0.875rem` / `14px` base)
WaterMelon uses generous, friendly, apple-like rounded corners everywhere:
- **Pills & Buttons (Primary CTAs, Badges, Search, Sort):** `9999px` (`rounded-full`) for hero/section CTAs & badges; `12px` for toolbar inputs/selects; `19.6px` (`~20px`) for floating `56px`-tall header glass islands (`rounded-xl` with scaled `--radius`).
- **Product Visual Tiles (Catalog):** `20px–24px` (`rounded-2xl` / `rounded-3xl`), `aspect-[4/3]` (`360×270px` at 3-col desktop).
- **Large Showcase / Product Detail Media:** `28px–31px` (`rounded-3xl`, computed `30.8px`).
- **Plan Cards / Info Cards / Steps:** `20px–25px` (`rounded-2xl`).
- **Term Option Tiles:** `16px–20px` (`rounded-xl`).
- **Footer Social Icon Buttons:** `8px–10px` (`rounded-lg`, `44×44px`).

---

## 5. Motion, Micro-Interactions & Decorative Systems

| Interaction / Element | Exact Behavior / Keyframe / Curve |
| :--- | :--- |
| **Hero Orbital Ring** | Concentric rotating rings (`@keyframes orbit-turn { to { transform: rotate(1turn); } }`, `linear infinite`, `will-change: transform`), masked by intersected radial ellipses (`mask-composite: intersect`) + vertical edge fade + central radial cream scrim (`radial-gradient(circle at 50% 48%, cream 98% 0%, cream 88% 17%, cream 58% 31%, transparent 52%)`) so text stays 100% legible. Pauses cleanly under `prefers-reduced-motion: reduce`. |
| **Hero / Primary CTA Hover** | `transform: translateY(-2px)` over `220ms cubic-bezier(0.22, 1, 0.36, 1)`. Magnetic subtle pull wrapper (`.watermelon-hero_actionMagnet`). |
| **Dropdown Menu Entrance** | `@keyframes catalog-menu-enter { 0% { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }`. |
| **Catalog Product Card Hover** | Image subtly zooms (`scale-[1.025]`, `duration-500 ease-out`) and bottom-anchored full-width dark pill CTA (`Налаштувати`, `h-11 rounded-full bg-neutral-950 text-white`) smoothly fades/slides in over the lower tile area. |
| **Cart Counter Spring Pop** | `.navigation-7_cartPulse`: `animation: cart-pop 0.35s cubic-bezier(0.2, 0.8, 0.25, 1)` peaking at `35% { transform: translateY(-2px) scale(1.2); }`. Badge is a `16px` emerald circle (`--wm-green-dark`) pinned `top-1 right-1`. |
| **Reviews Vertical Marquee** | 3 parallel columns scrolling continuously at staggered speeds/directions with CSS top & bottom gradient fade masks into `--wm-cream` (`linear-gradient(to bottom, bg, transparent 15%, transparent 85%, bg)`). |
| **Tactile Button Press** | Active states subtly depress (`translateY(1px)` over `160ms`). |
| **Reduced Motion Guard** | Every continuous animation (orbit, marquee, cart-pop, arrival slide) disables cleanly inside `@media (prefers-reduced-motion: reduce)`. |

---

## 6. Section-by-Section Homepage Blueprint (`9531px` total on 1440w)

### Section 0: Sticky Floating-Island Navigation (`88px` height, `sticky top-0 z-40`)
- **Desktop (`>= 1280px`):** Transparent outer `<nav>` (`px-8 py-4`) containing independent `56px`-tall glass islands (`gap: clamp(10px, 1.3vw, 20px)`):
  1. **Brand Pill** (`wm-nav-glass--brand`, `rounded-[20px]`): Symbol + Wordmark (`h-7`).
  2. **Dropdown Pills (3×):** `Каталог v`, `Покупцям v`, `Компанія v` — opening floating rounded glass popover cards (`rounded-3xl`, uppercase section kicker, 2-column icon-well + title + subtitle links).
  3. **Live Search Pill** (`flex-1 min-w-0 max-w-[360px]`): Magnifying glass + `"Сервіси, SaaS, FAQ"` live instant search with dropdown results.
  4. **Theme Toggle Pill** (`56×56px` circle): Moon/Sun icon toggling `.dark` on `<html>`.
  5. **Cart Pill** (`h-14 px-5`): Bag icon + `"Кошик"` + floating emerald item-count badge (`16px` pill).
  6. **Primary Dark CTA Pill** (`h-14 w-[clamp(102px,11vw,150px)] rounded-[20px] bg-[#171715] text-white`, inverted in dark mode): `"Увійти"`.
- **Mobile (`< 768px`):** 3-column grid (`grid-template-columns: auto minmax(0,1fr) auto`, `48px` height, `gap: 8px`): `[Brand Pill] [Search Pill] [Hamburger 48×48]`. Full-screen slide/overlay menu (`100dvh`) houses links, theme toggle, cart, and account CTA.
- **Floating Bottom-Left Language/Region Dock:** Fixed `bottom: max(16px, env(safe-area-inset-bottom))`, `left: 16px`, `48×48px` rounded-2xl popover button showing country flag (`🇺🇦`) for switching market/language/currency.

### Section 1: Orbital Hero (`min-h-[640px] h-[100svh]`)
- **Background:** Warm cream (`#FFFEFA`), slow-rotating multi-ring orbital field of rounded square app/item icons (`width: min(112px, 10cqw)`) behind a radial center scrim so icons frame the center cleanly without cluttering text.
- **Centerpiece (`max-w-[920px]`, centered):**
  - **H1:** Two crisp lines — Line 1 in deep ink (`Цифрові сервіси.`), Line 2 in vibrant accent red (`В одному місці.`).
  - **Subtitle:** `max-w-[600px]`, `18.7px`, muted ink (`78%`), 2 balanced lines.
  - **Dual Action Row (`mt-8 gap-2.5`):** Solid crimson pill (`Каталог`, `min-w-[154px] min-h-[54px] rounded-full bg-[#C4122C]`) + Solid forest-green pill (`Як це працює`, `bg-[#006E37]`). Stacks full-width on narrow mobile (`<= 410px`).

### Section 2: Manifesto Band (`~792px`)
- Minimalist centered brand statement: Uppercase sans headline (`МИ РУЙНУЄМО`) over oversized custom **dot-matrix / halftone pixel display lettering** (`СТАНДАРТИ`) composed of red, emerald, and ink dots, accented by a playful floating cursor-tag pill (`➤ Meloni`), anchored by a calm centered 1-line manifesto caption below.

### Section 3: Scale / Data Highlight (`~776px`, 2-Column Split)
- **Left Column:** Accent uppercase kicker (`МАСШТАБ ВИБОРУ`), large `60px` tight-tracked H2 (`Сервіси для життя й роботи.`), muted description, crimson pill CTA (`Переглянути каталог`).
- **Right Column:** Large rounded card (`rounded-[32px] border bg-[#F9F8F4]`) with horizontal gridlines and two monumental pill-topped vertical bars (vivid red bar `78` vs emerald bar `4`) with bold tabular numerals beneath.

### Section 4: Bento Mosaic Catalog Stats (`~967px`)
- Perimeter grid of soft warm-gray (`#F3F2EE`) rounded squares (`rounded-3xl`) interspersed with vibrant product/service icons forming an organic frame around a clean white-space center:
  - Kicker (`WATERMELON`) + Centered `60px` H2 (`Найбільший каталог`)
  - Hairline top/bottom dividers framing a 2-column KPI split (`82 сервісів` | `593 варіантів для покупки`) in bold tabular numerals
  - Centered crimson pill CTA with diagonal arrow (`Переглянути каталог ↗`).

### Section 5: Comparison Matrix (`~1049px`)
- Centered kicker (`ПОРІВНЯЙ ПІДХІД`) + `60px` H2 (`Більше, ніж просто місце для покупки.`).
- Elevated white rounded table card (`rounded-[28px] border shadow-soft max-w-[1024px] mx-auto px-8 py-6`) comparing `WaterMelon` (logo header, emerald `✓` marks) vs `Інші` (mostly red `×` marks) across 8 airy hairline-separated rows (`h-[64px]` each).

### Section 6: 4-Step Process Timeline (`~716px`)
- Centered kicker (`ЯК ЦЕ ПРАЦЮЄ`), `60px` H2, inline text link (`Детальніше про процес →`).
- **Desktop Horizontal Stepper:** Four numbered pill badges (`01`, `02`, `03`, `04`, rounded bordered pills) aligned over 4 hollow red-stroked circular nodes (`10px`) linked by a crisp `1px` horizontal connector line.
- **4 Step Cards Below (`grid-cols-4 gap-5`):** Rounded `24px` bordered cards on paper bg, bold `18px` H3 title + red checkmark + concise 2-line description.

### Section 7: Staggered Feature / Highlight Showcase (`~1023px`)
- Editorial top split: Left `60px` H2 + Right paragraph & dark ink pill CTA (`Переглянути системи ↗`).
- **4 Staggered/Overlapping Cards:** Desktop cards overlap horizontally with subtle alternating vertical offsets (`translateY`), crisp `4:3` top visual banner (`group-hover:scale-[1.025]`), white lower body with bold title, 2-line description, left category label, and right tabular price. Resets transforms cleanly (`transform: none`) below `900px`.

### Section 8: Global / Community Reach (`~752px`, 2-Column Split)
- Left column: Kicker, `60px` H2, subtitle, 3-column red-bulleted region/feature list, and a fine-bordered pill notice badge (`border-[var(--wm-red)]/45 rounded-full uppercase text-xs`).
- Right column: Large interactive circular globe/visual centerpiece with subtle ambient radial red glow.

### Section 9: Partners / Featured Realms (`~772px`)
- Header row: Kicker + `48px` H2 + subtitle on left; outlined pill CTA (`Усі партнери ↗`) on right.
- **2 Large Ambient-Wash Cards (`grid-cols-2 gap-6`):** Rounded `28px` cards with a delicate pastel radial gradient glow matching each card's primary identity color (e.g., mint green / sky blue), prominent logo/emblem, 3-line summary, and a crisp `44×44px` circular white arrow button (`↗`) pinned bottom-left.

### Section 10: Verified Social Proof / Reviews (`~852px`)
- **Left Column (~35% width):** Emerald kicker (`ПІДТВЕРДЖЕНИЙ ДОСВІД`), `48px` H2 (`Люди говорять краще за рекламу.`), short authenticity note, dark ink pill CTA (`Усі відгуки →`).
- **Right Column (~65% width):** 3-column vertically scrolling marquee of rounded `20px` white cards with top/bottom gradient fade masks. Each card contains: 5 crisp red stars (top-left), sky-blue `Telegram` source pill (top-right), authentic quote body, hairline divider, and an emerald circle-initial avatar (`36×36px`) + author name.

### Section 11: Full-Bleed Accent CTA Banner (`332px`)
- Full-width solid accent red (`#FC2836`) band (`py-28 px-8`) with high-contrast white `60px` H2 (`Знайди свій сервіс.`) + short dark-ink/soft-white subtitle on the left, and a generous pure-white pill CTA (`min-h-[56px] px-7 rounded-full text-[#C4122C] font-semibold`) on the right.

### Section 12: Dark Ink Footer (`608px`, `bg-[#171715] text-[#FFFEFA]`)
- **Top Grid:** Left brand column (bright `#FFFEFA` pill containing logo, 1-line tagline, 4 square-rounded `44×44px` bordered social buttons `border-white/20`, plus 2×2 payment method badges: Visa, Mastercard, Apple Pay, Google Pay) + Right 4-column link grid (`Каталог`, `Інформація`, `WaterMelon`, `Документи`), each column topped by a subtle `1px` hairline and `18px` white heading with `#F2F0CF/75` links.
- **Signature Giant Watermark:** Massive full-width hollow/stroked display wordmark (`WATERMELON`) spanning the bottom margin and gently fading into the dark background.
- **Bottom Legal Bar:** Copyright left, cookie preferences + stance note right.

---

## 7. Interactive Store Flows & Subpage Anatomy

### 7.1 Catalog / Store Page (`/catalog`)
- **Header Area:** Red uppercase breadcrumb kicker (`WATERMELON · ПОСЛУГИ`), `40–48px` H1 (`Наші послуги`) with right-aligned cross-link (`SaaS-системи ↗`), 2-line lead copy.
- **Unified Toolbar (`catalog-unified-controls`, `gap: 10px`, all controls `42px` tall, `12px` radius):**
  1. Search input (`flex-1`, magnifying icon, instant query filter)
  2. Sort dropdown (`↑↓ Рекомендовані`)
  3. Segmented View Switcher (`[Grid ⊞ | List ☰]`, `3px` padding, active inner `36×34px` `rounded-lg bg-muted`)
  4. Share Selection button (`Поділитися добіркою`, collapses to `42×42px` icon button on `< 640px`)
- **2-Column Layout (`240px minmax(0,1fr)`, `gap: 24px`):**
  - **Left Facet Sidebar (`Фільтри`):** Collapsible accordion groups (`Категорії`, `Статус`, `Тип видачі`). Supports **tri-state filter choices**: default, `included` (emerald `14%` tint + emerald filled checkbox), and `excluded` (red `10%` tint + strikethrough label). Collapses into a single toggleable accordion row on mobile (`< 1024px`).
  - **Results Header:** Right-aligned tabular item counter (`78 позицій`).
  - **Product Card Grid (`grid-cols-2 md:grid-cols-3 xl:grid-cols-4`, `gap-x-4 gap-y-8`):**
    - **Visual Tile (`aspect-[4/3] rounded-[20px] relative overflow-hidden`):** Ambient blurred pastel color wash generated from the item's emblem behind the crisp centered icon (`padding: 20%`).
    - **Overlay Micro-Pills (inside tile):**
      - Top-left row: Status pill (`✓ Активний` green tint / `◷ Передзамовлення` amber tint / `Немає в наявності` neutral) + Delivery pill (`🚚 Автовидача 3` sky-blue tint / `👤 Менеджер` violet tint).
      - Bottom-right: Discount pill (`-88%` rose tint + crimson text).
      - Bottom hover bar: Full-width dark pill (`Налаштувати`, `h-11 rounded-full bg-neutral-950 text-white`) revealed on hover.
    - **Card Footer (below tile, transparent bg, no box border):**
      - Bold title (`14px font-medium/semibold`)
      - 1–2 line muted subtitle (`13px`)
      - Bottom metadata row: `від` + bold tabular price (`500 ₴`) + muted strikethrough (`4 100 ₴`) on left; right-aligned compact summary (`5 планів · 14 термінів`).
  - **List View (`data-view="list"`):** Horizontal `16px`-padded bordered white cards (`rounded-2xl`) showing `48×48px` icon, title + condition badges, 3-line clamped description, plan/term counts, and right-aligned `22px` bold price.

### 7.2 Product Detail & Configurator Page (`/product/[slug]`)
- **Top 2-Column Hero Split (`gap-8`):**
  - Left: Giant `aspect-[4/3] max-h-[360px] rounded-[30px]` ambient-glow showcase tile with bottom-right circular zoom/expand button (`40×40px bg-white`).
  - Right: Inline `[Logo + 56px Title]`, subtle category pill (`♫ Музика`), short tagline, `Від 60 ₴ /місяць` + caption, full editorial description paragraph.
- **Lower 2-Column Configurator (`grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]`):**
  - **Left Column (`Вибрати план`):** Vertical stack of full-width selectable **Plan Radio Cards** (`rounded-[25px] p-5`). Unselected = `1px solid var(--border)`; **Selected = `2px solid var(--foreground)`** with filled ink check-circle radio icon! Each card displays plan name, right-aligned `Від X ₴ /місяць`, 2-line description, and 3 micro-pills (`У наявності`, `Автовидача/Менеджер`, `Повна гарантія`).
  - **Right Column (Sticky Configuration Panel, `rounded-[28px] border bg-card p-6`):**
    1. Selected plan heading + external/info icon + `Поділитися` pill button + plan detail copy.
    2. **`Вибрати термін` (Term Selector Grid):** 2–4 column cards (`min-h-[96px] rounded-[20px] p-3`, active `2px solid foreground`), each showing duration (`1 місяць`, `3 місяці`, `Назавжди`), corner mini status icons, bold tabular price, strikethrough old price, and effective per-month rate.
    3. **3-Column Fact Strip:** `Статус` | `Видача` | `Гарантія` with interactive tooltip badges.
    4. **`Переваги` (Benefits 2-Column Checklist):** Emerald `✓` checkmarks with crisp single-line perks.
    5. **3-Column Price & Savings Strip:**
       - `Звичайна ціна` (muted strikethrough `225 ₴`)
       - `Наша ціна` (`clamp(1.375rem, 5cqi, 2.25rem)` bold `60 ₴`) + centered mint-green `-73%` badge
       - `Ваша економія` (emerald bold `165 ₴`)
    6. **Action Row (`grid-cols-[1fr_auto_1fr] gap-2.5`):**
       - Primary dark pill (`h-14 rounded-full bg-[#171715] text-white`: `Купити зараз` / `Передзамовити`)
       - Pill quantity stepper (`- 1 +`, `h-14 rounded-full border`)
       - Secondary outlined pill (`h-14 rounded-full border border-neutral-300`: `До кошика`)
- **Below Configurator:** Product-scoped FAQ accordion (`Питання про ...`) + Similar items carousel (`Схожі сервіси`).

### 7.3 Cart & Thermal-Receipt Checkout (`/cart`)
- **Top 3-Step Progress Wizard:** Centered horizontal stepper with circular `40px` step nodes connected by hairlines (`1. Кошик` active filled emerald circle → `2. Оплата` → `3. Видача`).
- **2-Column Layout (`gap-12`):**
  - **Left Column (Buyer Form):** Red uppercase kicker (`ЗАХИЩЕНЕ ОФОРМЛЕННЯ`), `36px` H1 (`Кошик`), clean rounded inputs (`44–48px` height, `12px` radius: Name / Nickname, Email, Telegram, Comment), toggle switch, bordered inline **Promo Code** box (`Промокод` + right-aligned `Застосувати` text button), and consent checkboxes with emerald-underlined legal links.
  - **Right Column (Sticky Thermal Receipt Slot, `position: sticky; top: 104px`):**
    - Optional soft rose-tinted callout card (`Вже є акаунт?` + crimson CTA button).
    - **Thermal Receipt Paper (`.checkout-receipt__paper`):** Warm `#FFFEFA` paper with ultra-subtle `1px` horizontal paper-grain scanlines (`repeating-linear-gradient(0deg, transparent 0 3px, #17171507 3px 4px)`), emerging upward from a sleek matte-black printer bezel (`rounded-xl bg-[#171715]`) with a glowing emerald status LED!
    - Inside receipt: Centered brand logo, dashed `#AAA69B` divider, line items (`icon + title + variant · duration + status pill + inline [- 1 + ×] stepper + right-aligned tabular price`), dashed divider, bold `До сплати` total row.
    - Below printer bezel: Full-width pill CTA (`До оплати →`, soft-rose disabled until required fields valid, vibrant crimson when ready) + green shield `Захищений платіж` + Visa/Mastercard/ApplePay/GPay badges.

### 7.4 FAQ Page (`/faq`)
- Centered `48px` H1 (`Поширені питання`) + subtitle + wide centered pill search bar (`max-w-[640px] rounded-full h-12`).
- 2-column layout: Left category list (`rounded-full` active pill border + right-aligned muted counts) + Right large rounded container (`rounded-[28px] border bg-card`) holding hairline-divided expandable Q&A rows.
- **Signature Accordion Toggle:** Collapsed row has a subtle circular gray `+` button; **expanded row flips it into a solid vibrant red (`#FC2836`) circle with a white `×`**, accompanied by an uppercase muted category tag (`ЗАГАЛЬНІ ПИТАННЯ`).

---

## 8. Adaptation Blueprint: Translating `wtmelon.store` to Laconia Minecraft Server

To give **Laconia** the exact same boutique, trustworthy, award-grade polish as `wtmelon.store` (instead of a cluttered generic Minecraft template), map every structural pattern directly to Laconia's server & store domain:

| `wtmelon.store` Pattern | Laconia Minecraft Prototype Adaptation |
| :--- | :--- |
| **Warm Paper (`#FFFEFA`) + Deep Ink (`#171715`) + Dark Mode Toggle** | Keep the exact dual-theme foundation (warm editorial light mode + deep obsidian dark mode via header toggle) with **Laconia's brand accent colors** swapped in for `--accent-display`, `--accent-action`, and `--accent-secondary`. |
| **Floating Glass-Island Header (`wm-nav-glass`)** | `[Laconia Brand Pill]` + `[Магазин v]` `[Сервер v]` `[Спільнота v]` + `[Quick Search / Copy IP Pill]` + `[🌙 Theme]` + `[🛍 Кошик + count badge]` + `[Грати / Кабінет dark pill]`. |
| **Orbital Rotating Icon Hero** | Rotating orbital rings of **Laconia Minecraft emblems, rank crests, enchanted items, keys, and realm badges** behind the radial scrim, framing Laconia's 2-line `Onest` display H1 + **Interactive One-Click Copy Server IP + Live Online Pill** + Dual Hero CTAs (`Відкрити магазин` + `Як почати грати`). |
| **Manifesto Dot-Matrix Band** | Bold Laconia server ethos statement using voxel/dot-matrix pixel display typography (naturally native to Minecraft!) + floating community cursor badge. |
| **Scale Chart / Bento Mosaic Stats** | Bento-framed server metrics (Online Peak / Unique Players / Realms / Custom Items / Uptime) with tabular numerals and icon-tile perimeter. |
| **Comparison Table (`WaterMelon vs Інші`)** | `Laconia vs Звичайні сервери` (No Pay-to-Win / Stable 20 TPS / Instant Auto-Delivery / Custom Mechanics / Active Moderation / 24/7 Support). |
| **4-Step Horizontal Timeline (`01–04`)** | `Як почати грати` or `Від вибору до видачі на сервері` (`01 Обираєш привілей → 02 Вводиш нікнейм → 03 Оплачуєш → 04 Автовидача за 10 секунд`). |
| **Catalog Grid + 240px Facet Sidebar + Borderless Ambient-Glow Cards** | Full interactive **Laconia Store**: filter by Category (Привілеї / Кейси / Валюта / Пропуски / Послуги), Status, Delivery (`Автовидача`), Search, Sort, Grid/List toggle. Each rank/case/pass card uses the `4:3` ambient-glow art tile, top-left status/auto-delivery micro-pills, bottom-right discount badge, and hover-reveal `"Налаштувати"` pill! |
| **Product Configurator (Modal / Drawer or View)** | Click any rank or bundle to open the **wtmelon-style Plan & Term Configurator**: choose tier/variant (`Місяць / 3 Місяці / Назавжди`), see emerald perk checkmarks, `Звичайна ціна / Наша ціна / Економія` strip, quantity stepper, and `Купити зараз` / `До кошика` (triggering the spring-pop emerald cart badge!). |
| **Thermal-Receipt Checkout Drawer / View** | Buyer enters **Minecraft Nickname** (with optional 2D/3D avatar preview!), Email/Telegram, Promo Code, and watches the **tactile thermal receipt** update live above the matte-black slot with emerald LED + `До оплати →`. |
| **Reviews Vertical 3-Col Marquee** | Real player reviews from Discord/Telegram in the 3-column faded vertical marquee. |
| **FAQ Accordion + Red CTA Strip + Dark Ink Footer** | Searchable FAQ & Rules section with the signature red `×` active accordion toggle, full-bleed accent CTA strip (`Готовий до пригод?`), and dark ink `#171715` footer with giant hollow `LACONIA` watermark wordmark. |
