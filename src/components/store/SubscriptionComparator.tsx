import { Check, Crown, Minus } from 'lucide-react';
import { useLocale } from '@/context';

export interface SubscriptionComparatorProps {
  activePlanId: string;
  onSelectPlan: (planId: string) => void;
}

interface CompareFeature {
  labelRu: string;
  labelUk: string;
  labelEn: string;
  lite: string | boolean;
  pro: string | boolean;
  full: string | boolean;
}

const ROWS: CompareFeature[] = [
  {
    labelRu: 'Стоимость',
    labelUk: 'Вартість',
    labelEn: 'Pricing',
    lite: '299 Ł / 30д',
    pro: '599 Ł / 30д',
    full: '2 699 Ł навсегда',
  },
  {
    labelRu: 'Скидка на 3 месяца',
    labelUk: 'Знижка на 3 місяці',
    labelEn: '90-day discount',
    lite: '749 Ł (−17%)',
    pro: '1 499 Ł (−17%)',
    full: 'Бессрочно',
  },
  {
    labelRu: 'Игровые наборы (киты)',
    labelUk: 'Ігрові набори (кіти)',
    labelEn: 'Included kits',
    lite: 'kit Лайт (30д)',
    pro: 'Лайт + PRO (30д)',
    full: 'Спонсор + Various + 2×',
  },
  {
    labelRu: 'Полёт в городе (/tfly)',
    labelUk: 'Політ у місті (/tfly)',
    labelEn: 'Town flight (/tfly)',
    lite: false,
    pro: true,
    full: true,
  },
  {
    labelRu: '/enderchest, /heal, /feed, /tpa',
    labelUk: '/enderchest, /heal, /feed, /tpa',
    labelEn: '/enderchest, /heal, /feed, /tpa',
    lite: false,
    pro: true,
    full: true,
  },
  {
    labelRu: 'Цвет города и нации на карте',
    labelUk: 'Колір міста і нації на карті',
    labelEn: 'Custom map colors',
    lite: false,
    pro: false,
    full: true,
  },
];

export function SubscriptionComparator({
  activePlanId,
  onSelectPlan,
}: SubscriptionComparatorProps) {
  const { locale } = useLocale();

  const heading =
    locale === 'uk'
      ? 'Порівняння підписок Lite / Pro / Full'
      : locale === 'en'
        ? 'Compare Lite / Pro / Full Tiers'
        : 'Сравнение подписок Lite / Pro / Full';

  const renderCell = (val: string | boolean) => {
    if (val === true) {
      return (
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-[#006E37] dark:text-emerald-300">
          <Check className="h-3.5 w-3.5 stroke-[2.8]" />
        </span>
      );
    }
    if (val === false) {
      return <Minus className="mx-auto h-4 w-4 text-[var(--muted-fg)] opacity-45" />;
    }
    return <span className="tabular-nums text-[13px] font-medium text-[var(--ink)]">{val}</span>;
  };

  return (
    <section className="rounded-[28px] border border-[var(--border)] bg-[var(--card)] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5">
        <div>
          <p className="eyebrow-kicker text-[var(--brand-action)]">LACONIO · /DONATE</p>
          <h2 className="mt-1 text-[22px] font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-[26px]">
            {heading}
          </h2>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--muted)] p-1">
          {(['lite', 'pro', 'full'] as const).map((tier) => {
            const active = activePlanId === tier;
            return (
              <button
                key={tier}
                type="button"
                onClick={() => onSelectPlan(tier)}
                className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold capitalize transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--ink)] text-[var(--bg-canvas)]'
                    : 'text-[var(--muted-fg)] hover:text-[var(--ink)]'
                }`}
              >
                {tier === 'full' && <Crown className="h-3 w-3 text-[#FF9900]" />}
                <span>{tier}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[540px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--border)] text-[12px] font-semibold uppercase tracking-wider text-[var(--muted-fg)]">
              <th className="py-3 pr-4">
                {locale === 'uk' ? 'Можливість' : locale === 'en' ? 'Feature' : 'Возможность'}
              </th>
              {(['lite', 'pro', 'full'] as const).map((tier) => (
                <th
                  key={tier}
                  className={`py-3 px-3 text-center capitalize ${
                    activePlanId === tier ? 'text-[var(--brand-action)]' : ''
                  }`}
                >
                  {tier}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {ROWS.map((row) => {
              const label =
                locale === 'uk' ? row.labelUk : locale === 'en' ? row.labelEn : row.labelRu;
              return (
                <tr key={row.labelRu} className="hover:bg-[var(--muted)]/50 transition-colors">
                  <td className="py-3.5 pr-4 text-[13.5px] font-medium text-[var(--ink)]">
                    {label}
                  </td>
                  <td
                    className={`py-3.5 px-3 text-center ${
                      activePlanId === 'lite' ? 'bg-orange-500/[0.04]' : ''
                    }`}
                  >
                    {renderCell(row.lite)}
                  </td>
                  <td
                    className={`py-3.5 px-3 text-center ${
                      activePlanId === 'pro' ? 'bg-orange-500/[0.04]' : ''
                    }`}
                  >
                    {renderCell(row.pro)}
                  </td>
                  <td
                    className={`py-3.5 px-3 text-center ${
                      activePlanId === 'full' ? 'bg-orange-500/[0.04]' : ''
                    }`}
                  >
                    {renderCell(row.full)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
