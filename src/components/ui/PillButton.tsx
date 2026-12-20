import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

export type PillButtonVariant =
  | 'primary'
  | 'emerald'
  | 'ink'
  | 'outline'
  | 'glass'
  | 'white';

export type PillButtonSize = 'sm' | 'md' | 'lg';

interface BasePillProps {
  variant?: PillButtonVariant;
  size?: PillButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonProps = BasePillProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & {
    as?: 'button';
    href?: never;
  };

type AnchorProps = BasePillProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'> & {
    as: 'a';
    href: string;
  };

export type PillButtonProps = ButtonProps | AnchorProps;

const VARIANT_CLASSES: Record<PillButtonVariant, string> = {
  primary:
    'bg-[var(--brand-action)] text-white hover:bg-[var(--brand-action-hover)] shadow-[0_10px_24px_-14px_rgba(217,85,0,0.65)]',
  emerald:
    'bg-[var(--brand-emerald-dark)] text-white hover:bg-[var(--brand-emerald)] shadow-[0_10px_24px_-14px_rgba(0,110,55,0.6)]',
  ink: 'bg-[var(--ink)] text-[var(--bg-canvas)] hover:opacity-92',
  outline:
    'border border-[var(--border)] bg-transparent text-[var(--ink)] hover:border-[var(--border-strong)] hover:bg-[var(--muted)]',
  glass: 'wm-nav-glass text-[var(--ink)]',
  white:
    'bg-white text-[var(--brand-action)] hover:bg-[#FFFEFA] shadow-[0_10px_26px_-14px_rgba(23,23,21,0.32)]',
};

const SIZE_CLASSES: Record<PillButtonSize, string> = {
  sm: 'h-9 px-4 text-[13px] gap-1.5',
  md: 'h-11 px-5 text-[14px] gap-2',
  lg: 'min-h-[54px] px-7 text-[15px] gap-2.5',
};

export function PillButton(props: PillButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    leftIcon,
    rightIcon,
    fullWidth = false,
    className = '',
    children,
  } = props;

  const sharedClasses = [
    'wm-cta-lift inline-flex items-center justify-center rounded-full font-semibold leading-none whitespace-nowrap select-none cursor-pointer',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (props.as === 'a') {
    const {
      as: _as,
      variant: _v,
      size: _s,
      leftIcon: _li,
      rightIcon: _ri,
      fullWidth: _fw,
      className: _cn,
      children: _ch,
      ...anchorRest
    } = props;

    return (
      <a className={sharedClasses} {...anchorRest}>
        {leftIcon && <span className="inline-flex shrink-0 items-center">{leftIcon}</span>}
        <span>{children}</span>
        {rightIcon && <span className="inline-flex shrink-0 items-center">{rightIcon}</span>}
      </a>
    );
  }

  const {
    as: _as,
    variant: _v,
    size: _s,
    leftIcon: _li,
    rightIcon: _ri,
    fullWidth: _fw,
    className: _cn,
    children: _ch,
    type = 'button',
    ...buttonRest
  } = props;

  return (
    <button type={type} className={sharedClasses} {...buttonRest}>
      {leftIcon && <span className="inline-flex shrink-0 items-center">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="inline-flex shrink-0 items-center">{rightIcon}</span>}
    </button>
  );
}
