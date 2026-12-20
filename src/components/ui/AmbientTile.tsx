import type { CSSProperties, ReactNode } from 'react';

export interface AmbientTileProps {
  image: string;
  alt: string;
  tint?: string;
  size?: 'md' | 'lg';
  aspectClassName?: string;
  imageClassName?: string;
  className?: string;
  topLeft?: ReactNode;
  topRight?: ReactNode;
  bottomRight?: ReactNode;
  hoverAction?: ReactNode;
  onClick?: () => void;
  children?: ReactNode;
}

export function AmbientTile({
  image,
  alt,
  tint = '#FF9900',
  size = 'md',
  aspectClassName = 'aspect-[4/3]',
  imageClassName = '',
  className = '',
  topLeft,
  topRight,
  bottomRight,
  hoverAction,
  onClick,
  children,
}: AmbientTileProps) {
  const radiusClass = size === 'lg' ? 'rounded-[28px]' : 'rounded-[20px]';
  const tileStyle = { '--tile-tint': tint } as CSSProperties;

  return (
    <div
      onClick={onClick}
      style={tileStyle}
      className={`ambient-tile-bg group/tile relative w-full overflow-hidden ${aspectClassName} ${radiusClass} ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {/* Subtle inner ambient halo behind artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-65 transition-opacity duration-500 group-hover/tile:opacity-90"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, color-mix(in srgb, var(--tile-tint) 34%, transparent) 0%, transparent 66%)',
        }}
      />

      {/* Centered studio artwork */}
      <div className="relative z-10 flex h-full w-full items-center justify-center p-[14%]">
        <img
          src={image}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={`max-h-full max-w-full rounded-2xl object-contain drop-shadow-[0_14px_24px_rgba(23,23,21,0.16)] transition-transform duration-500 ease-out group-hover/tile:scale-[1.045] group-hover:scale-[1.045] ${imageClassName}`}
        />
      </div>

      {/* Top-left micro-pills slot */}
      {topLeft && (
        <div className="pointer-events-none absolute top-3 left-3 z-20 flex flex-wrap items-center gap-1.5">
          {topLeft}
        </div>
      )}

      {/* Top-right slot */}
      {topRight && (
        <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
          {topRight}
        </div>
      )}

      {/* Bottom-right discount / action slot */}
      {bottomRight && (
        <div
          className={`absolute right-3 bottom-3 z-20 transition-opacity duration-200 ${
            hoverAction ? 'group-hover/tile:opacity-0 group-hover:opacity-0' : ''
          }`}
        >
          {bottomRight}
        </div>
      )}

      {/* Hover-reveal bottom CTA pill (wtmelon signature) */}
      {hoverAction && (
        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-30 translate-y-2 opacity-0 transition-all duration-250 ease-out group-hover/tile:pointer-events-auto group-hover/tile:translate-y-0 group-hover/tile:opacity-100 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
          {hoverAction}
        </div>
      )}

      {children}
    </div>
  );
}
