import { useId } from 'react';

export interface LaconioLogoProps {
  size?: number;
  showWordmark?: boolean;
  variant?: 'gradient' | 'solid' | 'mono';
  className?: string;
  wordmarkClassName?: string;
}

export function LaconioLogo({
  size = 28,
  showWordmark = false,
  variant = 'gradient',
  className = '',
  wordmarkClassName = '',
}: LaconioLogoProps) {
  const uid = useId().replace(/:/g, '');
  const gradLeftId = `lcn-grad-l-${uid}`;
  const gradRightId = `lcn-grad-r-${uid}`;

  const leftFill =
    variant === 'gradient'
      ? `url(#${gradLeftId})`
      : variant === 'solid'
        ? '#FF9900'
        : 'currentColor';

  const rightFill =
    variant === 'gradient'
      ? `url(#${gradRightId})`
      : variant === 'solid'
        ? '#FF9900'
        : 'currentColor';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 1022 1020.33"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {variant === 'gradient' && (
          <defs>
            <linearGradient
              id={gradLeftId}
              x1="-96.01"
              y1="179.23"
              x2="847.38"
              y2="1122.62"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#FFA800" />
              <stop offset="1" stopColor="#FF7E00" />
            </linearGradient>
            <linearGradient
              id={gradRightId}
              x1="180.06"
              y1="-96.84"
              x2="1123.45"
              y2="846.54"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#FFA800" />
              <stop offset="1" stopColor="#FF7E00" />
            </linearGradient>
          </defs>
        )}
        <path
          fill={leftFill}
          d="M441.7,0H28.15C12.6,0,0,12.6,0,28.15v334.04c0,15.55,12.6,28.15,28.15,28.15h281.78c15.55,0,28.15-12.6,28.15-28.15v-54.36c0-15.55-12.6-28.15-28.15-28.15h-171.68c-15.55,0-28.15-12.6-28.15-28.15v-113.85c0-15.55,12.6-28.15,28.15-28.15h193.92c15.55,0,28.15,12.6,28.15,28.15v290.67c0,15.55-12.6,28.15-28.15,28.15H79.3c-15.55,0-28.15,12.6-28.15,28.15v50.46c0,15.55,12.6,28.15,28.15,28.15h252.86c15.55,0,28.15,12.6,28.15,28.15v290.67c0,15.55-12.6,28.15-28.15,28.15h-193.92c-15.55,0-28.15-12.6-28.15-28.15v-113.85c0-15.55,12.6-28.15,28.15-28.15h171.68c15.55,0,28.15-12.6,28.15-28.15v-54.36c0-15.55-12.6-28.15-28.15-28.15H28.15c-15.55,0-28.15,12.6-28.15,28.15v334.6c0,15.55,12.6,28.15,28.15,28.15h413.56c15.55,0,28.15-12.6,28.15-28.15V28.15c0-15.55-12.6-28.15-28.15-28.15Z"
        />
        <path
          fill={rightFill}
          d="M883.76,279.69h-171.68c-15.55,0-28.15,12.6-28.15,28.15v54.36c0,15.55,12.6,28.15,28.15,28.15h281.78c15.55,0,28.15-12.6,28.15-28.15V28.15c0-15.55-12.6-28.15-28.15-28.15h-413.56c-15.55,0-28.15,12.6-28.15,28.15v964.04c0,15.55,12.6,28.15,28.15,28.15h413.56c15.55,0,28.15-12.6,28.15-28.15v-334.6c0-15.55-12.6-28.15-28.15-28.15h-281.78c-15.55,0-28.15,12.6-28.15,28.15v54.36c0,15.55,12.6,28.15,28.15,28.15h171.68c15.55,0,28.15,12.6,28.15,28.15v113.85c0,15.55-12.6,28.15-28.15,28.15h-193.92c-15.55,0-28.15-12.6-28.15-28.15v-290.67c0-15.55,12.6-28.15,28.15-28.15h252.86c15.55,0,28.15-12.6,28.15-28.15v-50.46c0-15.55-12.6-28.15-28.15-28.15h-252.86c-15.55,0-28.15-12.6-28.15-28.15V137.69c0-15.55,12.6-28.15,28.15-28.15h193.92c15.55,0,28.15,12.6,28.15,28.15v113.85c0,15.55-12.6,28.15-28.15,28.15Z"
        />
      </svg>
      {showWordmark && (
        <span
          className={`font-bold tracking-[-0.04em] leading-none ${wordmarkClassName || 'text-[17px]'}`}
        >
          LACONIO
        </span>
      )}
    </span>
  );
}
