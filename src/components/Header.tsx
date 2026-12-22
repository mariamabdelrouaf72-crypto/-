import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { MemoLogo } from './MemoLogo';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#menu', label: 'القائمة' },
  { href: '#trays', label: 'كوّن صينيتك' },
  { href: '#story', label: 'سر الصنعة' },
  { href: '#locations', label: 'فروعنا' },
];

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-[#051a23]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single wordmark element */}
        <a
          href="#top"
          aria-label="ميمو — الرئيسية"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sea"
        >
          <MemoLogo size="sm" />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden items-center gap-8 text-sm font-medium text-muted md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-ink hover:underline hover:underline-offset-8 hover:decoration-sea focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sea"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary cart action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-sea px-4 py-2 text-sm font-semibold text-canvas transition-colors duration-150 hover:bg-sea-hover whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sea"
            aria-label={cartCount > 0 ? `فتح السلة، ${cartCount} أصناف` : 'فتح السلة'}
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>السلة</span>
            {cartCount > 0 && (
              <span className="tabular-nums font-semibold">
                ({cartCount.toLocaleString('ar-EG')})
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-line text-ink md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sea"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="قائمة الجوال"
          className="border-t border-line bg-canvas px-5 py-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-line">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center text-sm font-medium text-ink"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
