import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import {
  PREP_OPTIONS,
  SALT_OPTIONS,
  WEIGHT_OPTIONS,
  formatPrice,
} from '../data/menu';
import { Product } from '../types';
import { DishImage } from './DishVisual';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    quantity: number,
    options?: {
      unitPrice: number;
      variantKey: string;
      variantSummary: string;
    }
  ) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [weightId, setWeightId] = useState('half');
  const [saltId, setSaltId] = useState('light');
  const [prepId, setPrepId] = useState('fillet');

  useEffect(() => {
    setQuantity(1);
    setWeightId('half');
    setPrepId('fillet');
    if (product?.saltLevel === 'ملح مظبوط') {
      setSaltId('balanced');
    } else if (product?.saltLevel === 'ملح متوسط') {
      setSaltId('classic');
    } else {
      setSaltId('light');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const weightObj = WEIGHT_OPTIONS.find((w) => w.id === weightId) ?? WEIGHT_OPTIONS[1];
  const saltObj = SALT_OPTIONS.find((s) => s.id === saltId) ?? SALT_OPTIONS[0];
  const prepObj = PREP_OPTIONS.find((p) => p.id === prepId) ?? PREP_OPTIONS[0];

  const effectivePrice = product.supportsOptions
    ? Math.round((product.price * weightObj.multiplier) / 5) * 5
    : product.price;

  const handleAdd = () => {
    if (product.supportsOptions) {
      onAddToCart(product, quantity, {
        unitPrice: effectivePrice,
        variantKey: `${product.id}-${weightObj.id}-${saltObj.id}-${prepObj.id}`,
        variantSummary: `${weightObj.label} · ${saltObj.label} · ${prepObj.label}`,
      });
    } else {
      onAddToCart(product, quantity);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-line bg-canvas shadow-xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق تفاصيل الصنف"
          className="absolute top-3 left-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-canvas/90 text-ink shadow-sm transition-colors hover:bg-surface"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[4/3] bg-surface md:aspect-auto md:h-full">
          <DishImage
            src={product.image}
            alt={product.name}
            accentColor={product.accentColor}
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-7">
          <div>
            <p className="text-xs font-medium text-muted">
              {product.categoryLabel}
              {product.saltLevel ? ` · ${product.saltLevel}` : ''}
              {` · ${
                product.supportsOptions
                  ? `${weightObj.label} (${weightObj.grams.toLocaleString('ar-EG')} جم)`
                  : `${product.unitLabel} (${product.weightGrams.toLocaleString('ar-EG')} جم)`
              }`}
            </p>
            <h2
              id="product-modal-title"
              className="mt-2 text-2xl font-semibold text-ink sm:text-3xl"
            >
              {product.name}
            </h2>
            <p className="mt-2 text-lg font-semibold text-sea tabular-nums">
              {formatPrice(effectivePrice)}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {product.description}
            </p>

            {product.supportsOptions && (
              <div className="mt-5 space-y-4 border-t border-line pt-4">
                {/* Weight selector */}
                <div>
                  <p className="mb-2 text-xs font-semibold text-ink">اختَر الوزن</p>
                  <div className="grid grid-cols-3 gap-2">
                    {WEIGHT_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setWeightId(opt.id)}
                        className={`min-h-[40px] rounded-lg border px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                          weightId === opt.id
                            ? 'border-sea bg-sea-soft text-sea'
                            : 'border-line bg-canvas text-muted hover:border-ink hover:text-ink'
                        }`}
                      >
                        {opt.label}
                        {opt.badge ? ` (${opt.badge})` : ''}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Salt level */}
                <div>
                  <p className="mb-2 text-xs font-semibold text-ink">درجة الملوحة</p>
                  <div className="grid grid-cols-3 gap-2">
                    {SALT_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSaltId(opt.id)}
                        className={`min-h-[40px] rounded-lg border px-1.5 py-1.5 text-[11px] font-medium transition-colors ${
                          saltId === opt.id
                            ? 'border-sea bg-sea-soft text-sea'
                            : 'border-line bg-canvas text-muted hover:border-ink hover:text-ink'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Prep method */}
                <div>
                  <p className="mb-2 text-xs font-semibold text-ink">طريقة التجهيز</p>
                  <div className="grid grid-cols-2 gap-2">
                    {PREP_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPrepId(opt.id)}
                        className={`min-h-[40px] rounded-lg border px-2 py-1.5 text-xs font-medium transition-colors ${
                          prepId === opt.id
                            ? 'border-sea bg-sea-soft text-sea'
                            : 'border-line bg-canvas text-muted hover:border-ink hover:text-ink'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="mt-5 border-t border-line pt-4">
              <p className="text-xs font-semibold text-ink">المكونات والتجهيز</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {product.ingredients.join(' · ')}
              </p>
              <p className="mt-2.5 text-xs text-muted">
                <span className="font-semibold text-ink">التقديم: </span>
                {product.servingNote}
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
            <div className="inline-flex h-11 items-center rounded-lg border border-line bg-surface">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="إنقاص الكمية"
                className="flex h-full w-10 items-center justify-center text-ink transition-colors hover:text-sea"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-[2.25rem] text-center text-sm font-semibold text-ink tabular-nums">
                {quantity.toLocaleString('ar-EG')}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="زيادة الكمية"
                className="flex h-full w-10 items-center justify-center text-ink transition-colors hover:text-sea"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-sea px-4 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-sea-hover whitespace-nowrap"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">
                أضف ({formatPrice(effectivePrice * quantity)})
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
