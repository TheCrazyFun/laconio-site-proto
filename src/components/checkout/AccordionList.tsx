import { useState } from 'react';
import { Plus, ShieldAlert, X } from 'lucide-react';

export interface AccordionEntry {
  id: string;
  categoryTag: string;
  title: string;
  content: string;
  /** Optional rule clause code (e.g. "1.1", "8") */
  badgeCode?: string;
  /** Optional penalty description for server rules */
  penalty?: string;
  penaltyLabel?: string;
}

export interface AccordionListProps {
  items: AccordionEntry[];
  /** Optionally open the first item by default */
  defaultOpenId?: string | null;
  emptyState?: React.ReactNode;
}

export function AccordionList({
  items,
  defaultOpenId = null,
  emptyState,
}: AccordionListProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);

  if (items.length === 0) {
    return (
      <div className="rounded-[28px] border border-[var(--border)] bg-[var(--card)] p-10 text-center">
        {emptyState}
      </div>
    );
  }

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--card)] shadow-[var(--shadow-soft)]">
      <div className="divide-y divide-[var(--border)]">
        {items.map((item) => {
          const isOpen = openId === item.id;
          const panelId = `accordion-panel-${item.id}`;
          const triggerId = `accordion-trigger-${item.id}`;

          return (
            <div
              key={item.id}
              className={`transition-colors duration-200 ${
                isOpen ? 'bg-[var(--muted)]/35 dark:bg-white/[0.02]' : ''
              }`}
            >
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="group flex w-full cursor-pointer items-start justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[var(--muted)]/45 sm:px-7 sm:py-6"
              >
                <div className="min-w-0 flex-1 space-y-2">
                  {/* Uppercase Muted Category Tag + Optional Rule Clause Badge */}
                  <div className="flex flex-wrap items-center gap-2">
                    {item.badgeCode && (
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold transition-colors ${
                          isOpen
                            ? 'bg-[var(--brand-orange)] text-white'
                            : 'bg-orange-500/12 text-[var(--brand-action)] dark:bg-orange-400/16 dark:text-orange-300'
                        }`}
                      >
                        § {item.badgeCode}
                      </span>
                    )}
                    <span className="text-[11px] font-bold tracking-[0.14em] text-[var(--muted-fg)] uppercase">
                      {item.categoryTag}
                    </span>
                    {item.penalty && !isOpen && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-500/10 px-2 py-0.5 text-[10.5px] font-semibold text-[#C4122C] dark:bg-red-400/14 dark:text-red-300">
                        <ShieldAlert className="h-3 w-3" />
                        <span>{item.penaltyLabel ?? 'Наказание'}</span>
                      </span>
                    )}
                  </div>

                  {/* Question / Rule Heading */}
                  <h3 className="text-[16px] font-semibold leading-[1.38] tracking-[-0.015em] text-[var(--ink)] sm:text-[17.5px]">
                    {item.title}
                  </h3>
                </div>

                {/* Signature wtmelon Accordion Toggle: muted '+' -> solid Laconio orange '#FF7E00' circle with crisp white '×' */}
                <span
                  aria-hidden="true"
                  className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-250 ease-out sm:h-10 sm:w-10 ${
                    isOpen
                      ? 'rotate-90 bg-[#FF7E00] text-white shadow-[0_10px_22px_-8px_rgba(255,126,0,0.85)]'
                      : 'bg-[var(--muted)] text-[var(--ink)] group-hover:bg-[var(--border)]'
                  }`}
                >
                  {isOpen ? (
                    <X className="h-4 w-4 stroke-[2.5]" />
                  ) : (
                    <Plus className="h-4 w-4 stroke-[2.25]" />
                  )}
                </span>
              </button>

              {/* Smooth Grid-Row Accordion Body */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="grid transition-[grid-template-rows,opacity] duration-250 ease-out"
                style={{
                  gridTemplateRows: isOpen ? '1fr' : '0fr',
                  opacity: isOpen ? 1 : 0,
                }}
              >
                <div className="overflow-hidden">
                  <div className="px-5 pb-6 sm:px-7 sm:pb-7">
                    <p className="max-w-[740px] text-[14.5px] leading-[1.68] text-[var(--ink)]/82 sm:text-[15px]">
                      {item.content}
                    </p>

                    {item.penalty && (
                      <div className="mt-4 inline-flex max-w-full items-start gap-2 rounded-2xl border border-red-500/20 bg-red-500/[0.08] px-3.5 py-2.5 text-[13px] text-[#B91C1C] dark:border-red-400/20 dark:bg-red-500/[0.12] dark:text-red-300">
                        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>
                          <strong className="font-semibold">
                            {item.penaltyLabel ?? 'Наказание'}:
                          </strong>{' '}
                          {item.penalty}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
