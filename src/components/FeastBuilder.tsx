import { useMemo, useState } from 'react';
import { Check, Plus, RotateCcw, ShoppingBag, X } from 'lucide-react';
import {
  BESTSELLER_TRAY_IDS,
  TRAY_DISCOUNT_RATE,
  TRAY_ELIGIBLE_ITEMS,
  TRAY_SIZE,
  formatPrice,
} from '../data/menu';
import { DishImage } from './DishVisual';

interface FeastBuilderProps {
  onAddCustomTray: (
    selected: { name: string; count: number; color: string; image?: string }[],
    unitPrice: number
  ) => void;
}

export function FeastBuilder({ onAddCustomTray }: FeastBuilderProps) {
  const [slots, setSlots] = useState<string[]>([]);
  const [addedFlash, setAddedFlash] = useState(false);

  const selectedProducts = useMemo(
    () =>
      slots
        .map((id) => TRAY_ELIGIBLE_ITEMS.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [slots]
  );

  const rawSubtotal = selectedProducts.reduce((sum, item) => sum + item.price, 0);
  const discountedTotal = Math.round(rawSubtotal * (1 - TRAY_DISCOUNT_RATE));
  const savings = rawSubtotal - discountedTotal;
  const isFull = slots.length === TRAY_SIZE;

  const handleAddItem = (id: string) => {
    if (slots.length >= TRAY_SIZE) return;
    setSlots((prev) => [...prev, id]);
  };

  const handleRemoveAt = (index: number) => {
    setSlots((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleConfirmTray = () => {
    if (!isFull) return;
    const grouped = new Map<
      string,
      { name: string; count: number; color: string; image?: string }
    >();
    for (const product of selectedProducts) {
      const existing = grouped.get(product.id);
      if (existing) {
        existing.count += 1;
      } else {
        grouped.set(product.id, {
          name: product.name,
          count: 1,
          color: product.accentColor,
          image: product.image,
        });
      }
    }
    onAddCustomTray(Array.from(grouped.values()), discountedTotal);
    setAddedFlash(true);
    setSlots([]);
    window.setTimeout(() => setAddedFlash(false), 1800);
  };

  return (
    <section
      id="trays"
      className="border-y border-line/75 bg-[#06222d]/55 py-16 backdrop-blur-[2px] lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="mb-2 text-xs font-medium text-sea">
              صواني العيلة · خصم ١٢٪ + إضافات مجانية
            </p>
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl">
              كوّن صينيتك من ٤ أطباق
            </h2>
            <p className="mt-2 text-base leading-relaxed text-muted">
              اختر ٤ أطباق من قائمتنا الطازجة وشاهد شكل صينيتك لحظياً قبل الطلب، مع خصم
              ١٢٪ وإضافات السفرة كاملة مجاناً.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSlots(BESTSELLER_TRAY_IDS)}
              className="min-h-[40px] rounded-lg border border-line bg-canvas px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink whitespace-nowrap shrink-0"
            >
              تشكيلة الأكثر طلباً
            </button>
            {slots.length > 0 && (
              <button
                type="button"
                onClick={() => setSlots([])}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-ink whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>إفراغ</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Dish picker with real thumbnail photos */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-1">
            {TRAY_ELIGIBLE_ITEMS.map((item) => {
              const countInTray = slots.filter((id) => id === item.id).length;
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 rounded-xl border border-line bg-canvas p-3"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="h-14 w-18 shrink-0 overflow-hidden rounded-lg bg-surface">
                      <DishImage
                        src={item.image}
                        alt={item.name}
                        accentColor={item.accentColor}
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate font-sans text-base font-semibold text-ink">
                        {item.name}
                      </h3>
                      <p className="text-xs text-muted tabular-nums">
                        {item.unitLabel} · {formatPrice(item.price)}
                        {item.saltLevel ? ` · ${item.saltLevel}` : ''}
                        {countInTray > 0 && (
                          <span className="font-semibold text-sea">
                            {' '}
                            · في الصينية: {countInTray.toLocaleString('ar-EG')}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={isFull}
                    onClick={() => handleAddItem(item.id)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-line bg-canvas px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-sea hover:bg-sea hover:text-canvas disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>أضف</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Photo-filled tray preview */}
          <div className="flex flex-col justify-between rounded-xl border border-line bg-canvas p-6 lg:col-span-5">
            <div>
              <div className="mb-5 flex items-center justify-between border-b border-line pb-3">
                <span className="text-base font-semibold text-ink">معاينة صينيتك</span>
                <span className="text-sm font-medium text-muted tabular-nums">
                  {slots.length.toLocaleString('ar-EG')} / {TRAY_SIZE.toLocaleString('ar-EG')} أطباق
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {Array.from({ length: TRAY_SIZE }).map((_, idx) => {
                  const item = selectedProducts[idx];
                  return (
                    <div
                      key={idx}
                      className={`relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-xl border text-center transition-colors ${
                        item
                          ? 'border-line bg-surface'
                          : 'border-dashed border-line bg-canvas/60'
                      }`}
                    >
                      {item ? (
                        <>
                          <DishImage
                            src={item.image}
                            alt={item.name}
                            accentColor={item.accentColor}
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-2.5 pt-6 pb-2 text-right">
                            <span className="line-clamp-1 text-xs font-medium text-white">
                              {item.name}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveAt(idx)}
                            aria-label={`إزالة ${item.name}`}
                            className="absolute top-2 left-2 flex h-7 w-7 items-center justify-center rounded-full bg-canvas/95 text-ink shadow-xs transition-colors hover:bg-sea hover:text-canvas"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </>
                      ) : (
                        <span className="text-xs text-muted tabular-nums">
                          طبق {(idx + 1).toLocaleString('ar-EG')}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Included free sides */}
              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-line pt-4 text-xs text-muted">
                {['عيش بلدي طازج', 'بولة طحينة سمسم', 'بصل أخضر وفجل', 'ليمون بلدي'].map(
                  (side) => (
                    <div key={side} className="flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 text-sea shrink-0" aria-hidden="true" />
                      <span>{side}</span>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="mt-6 border-t border-line pt-5">
              <div className="mb-4 space-y-1.5 text-sm">
                <div className="flex items-center justify-between text-muted">
                  <span>قيمة الأطباق منفردة</span>
                  <span className="tabular-nums line-through">
                    {formatPrice(rawSubtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-muted">
                  <span>خصم الصينية (١٢٪)</span>
                  <span className="tabular-nums text-sea">-{formatPrice(savings)}</span>
                </div>
                <div className="flex items-center justify-between pt-1 text-base font-semibold text-ink">
                  <span>إجمالي الصينية</span>
                  <span className="tabular-nums">{formatPrice(discountedTotal)}</span>
                </div>
              </div>

              <button
                type="button"
                disabled={!isFull}
                onClick={handleConfirmTray}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-sea px-5 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-sea-hover disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>
                  {addedFlash
                    ? 'تمت إضافة الصينية للسلة'
                    : isFull
                      ? 'أضف الصينية للسلة'
                      : `اختر ${(TRAY_SIZE - slots.length).toLocaleString('ar-EG')} أطباق أخرى لإكمال الصينية`}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
