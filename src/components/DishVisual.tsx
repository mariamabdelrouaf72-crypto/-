import { useState } from 'react';
import { TRAY_ELIGIBLE_ITEMS } from '../data/menu';

interface DishImageProps {
  src?: string;
  alt: string;
  accentColor: string;
  className?: string;
}

export function DishImage({ src, alt, accentColor, className = '' }: DishImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-surface ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg viewBox="0 0 120 80" className="h-20 w-28" aria-hidden="true">
          <path d="M18 40C34 18 68 18 86 40C68 62 34 62 18 40Z" fill={accentColor} />
          <path d="M84 40L106 24V56L84 40Z" fill={accentColor} opacity="0.85" />
          <circle cx="36" cy="36" r="3" fill="#F9F9F6" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

export function DishTokenSvg({
  color,
  size = 42,
}: {
  color: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="24" cy="24" r="20" fill="#0B2D3A" stroke="#184958" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="14" fill={color} fillOpacity="0.24" />
      <path d="M12 24C16.2 17.5 25 17 31 24C25 31 16.2 30.5 12 24Z" fill={color} />
      <path d="M30 24L36.5 19V29L30 24Z" fill={color} fillOpacity="0.88" />
      <circle cx="17.5" cy="22.8" r="1.2" fill="#061B24" />
    </svg>
  );
}

export function CustomTrayIllustration() {
  const sampleItems = TRAY_ELIGIBLE_ITEMS.slice(0, 4);

  return (
    <div className="flex h-full w-full items-center justify-center bg-surface p-6">
      <div className="w-full max-w-[260px] rounded-xl border border-line bg-canvas p-4 shadow-xs transition-transform duration-200 group-hover:scale-[1.02]">
        <div className="mb-3 flex items-center justify-between border-b border-line pb-2 text-[11px] font-medium text-muted">
          <span>صينية ميمو للعيلة</span>
          <span className="tabular-nums">٤ أطباق + إضافات</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {sampleItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center justify-center rounded-lg bg-surface p-2.5 text-center"
            >
              <DishTokenSvg color={item.accentColor} size={38} />
              <span className="mt-1.5 line-clamp-1 text-[10px] font-medium text-ink">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
