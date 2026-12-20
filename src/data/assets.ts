export const GENERATED_ASSETS = {
  subLite: './assets/generated/sub-lite.png',
  subPro: './assets/generated/sub-pro.png',
  subFull: './assets/generated/sub-full.png',
  lakoinCoin: './assets/generated/lakoin-coin.png',
  kitWarrior: './assets/generated/kit-warrior.png',
  kitEngineer: './assets/generated/kit-engineer.png',
  kitWizard: './assets/generated/kit-wizard.png',
  kitAlchemist: './assets/generated/kit-alchemist.png',
  kitBuilder: './assets/generated/kit-builder.png',
  kitCavalry: './assets/generated/kit-cavalry.png',
  systemFactories: './assets/generated/system-factories.png',
  systemArtillery: './assets/generated/system-artillery.png',
  systemMissaria: './assets/generated/system-missaria.png',
  systemNations: './assets/generated/system-nations.png',
} as const;

export type GeneratedAssetKey = keyof typeof GENERATED_ASSETS;

export const LEGACY_ASSETS = {
  logo: './assets/legacy/laconio-logo.svg',
  heroBg: './assets/legacy/hero-bg.png',
  bgPattern: './assets/legacy/bg-pattern-lcn.png',
  economyGold: './assets/legacy/economy-gold.jpg',
  partnerVpi: './assets/legacy/partner-vpi.jpg',
  partnerTyan: './assets/legacy/partner-tyan.jpg',
  partnerPrfks: './assets/legacy/partner-prfks.png',
} as const;

export type LegacyAssetKey = keyof typeof LEGACY_ASSETS;

export interface OrbitItem {
  id: string;
  label: string;
  image: string;
  tint: string;
  slug?: string;
}

export const ORBIT_ITEMS: OrbitItem[] = [
  {
    id: 'orbit-full',
    label: 'Full',
    image: GENERATED_ASSETS.subFull,
    tint: '#FF9900',
    slug: 'full',
  },
  {
    id: 'orbit-pro',
    label: 'Pro',
    image: GENERATED_ASSETS.subPro,
    tint: '#0EA5E9',
    slug: 'pro',
  },
  {
    id: 'orbit-lite',
    label: 'Lite',
    image: GENERATED_ASSETS.subLite,
    tint: '#019249',
    slug: 'lite',
  },
  {
    id: 'orbit-lakoin',
    label: 'Лакоины Ł',
    image: GENERATED_ASSETS.lakoinCoin,
    tint: '#F59E0B',
    slug: 'lakoin-600',
  },
  {
    id: 'orbit-warrior',
    label: 'Воин',
    image: GENERATED_ASSETS.kitWarrior,
    tint: '#EA580C',
    slug: 'kit-voin',
  },
  {
    id: 'orbit-engineer',
    label: 'Инженер',
    image: GENERATED_ASSETS.kitEngineer,
    tint: '#DC2626',
    slug: 'kit-inzhener',
  },
  {
    id: 'orbit-wizard',
    label: 'Чародей',
    image: GENERATED_ASSETS.kitWizard,
    tint: '#8B5CF6',
    slug: 'kit-charodey',
  },
  {
    id: 'orbit-alchemist',
    label: 'Алхимик',
    image: GENERATED_ASSETS.kitAlchemist,
    tint: '#10B981',
    slug: 'kit-alhimik',
  },
  {
    id: 'orbit-builder',
    label: 'Обсидиан',
    image: GENERATED_ASSETS.kitBuilder,
    tint: '#06B6D4',
    slug: 'build-obsidian',
  },
  {
    id: 'orbit-cavalry',
    label: 'Наездник+',
    image: GENERATED_ASSETS.kitCavalry,
    tint: '#D97706',
    slug: 'kit-naezdnik-plus',
  },
  {
    id: 'orbit-factories',
    label: 'Шахты и заводы',
    image: GENERATED_ASSETS.systemFactories,
    tint: '#F97316',
  },
  {
    id: 'orbit-artillery',
    label: 'Артиллерия',
    image: GENERATED_ASSETS.systemArtillery,
    tint: '#B45309',
  },
  {
    id: 'orbit-missaria',
    label: 'Флот Missaria',
    image: GENERATED_ASSETS.systemMissaria,
    tint: '#0284C7',
  },
  {
    id: 'orbit-nations',
    label: 'Государства',
    image: GENERATED_ASSETS.systemNations,
    tint: '#059669',
  },
];
