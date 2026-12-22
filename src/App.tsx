import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ChevronDown, Minus, Plus, Search, SlidersHorizontal } from 'lucide-react';
import {
  BRANCHES,
  CATEGORIES,
  CRAFT_STEPS,
  EXTRAS_ADDONS,
  FAQS,
  HERO_IMAGE,
  MENU_PRODUCTS,
  TESTIMONIALS,
  formatPrice,
} from './data/menu';
import { AddOn, CartItem, CategoryId, Product } from './types';
import { Header } from './components/Header';
import { CustomTrayIllustration, DishImage } from './components/DishVisual';
import { FeastBuilder } from './components/FeastBuilder';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { MemoLogo } from './components/MemoLogo';

const CART_STORAGE_KEY = 'mariam_feseekh_cart_v2';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2400);
  };

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_PRODUCTS.filter((product) => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.note.toLowerCase().includes(query) ||
        product.categoryLabel.toLowerCase().includes(query)
      );
    });
  }, [activeCategory, searchQuery]);

  const getProductCartQty = (productId: string) =>
    cart
      .filter((item) => item.productId === productId)
      .reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (
    product: Product,
    quantity = 1,
    options?: {
      unitPrice: number;
      variantKey: string;
      variantSummary: string;
    }
  ) => {
    const itemId = options?.variantKey ?? product.id;
    const unitPrice = options?.unitPrice ?? product.price;
    const variantSummary =
      options?.variantSummary ??
      (product.supportsOptions
        ? `${product.unitLabel} · ${product.saltLevel ?? 'ملح مظبوط'} · مخلي وجاهز للأكل`
        : undefined);

    setCart((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          id: itemId,
          productId: product.id,
          name: product.name,
          unitPrice,
          quantity,
          image: product.image,
          accentColor: product.accentColor,
          variantSummary,
        },
      ];
    });
    showToast(`تمت إضافة «${product.name}» للسلة`);
  };

  const handleAddExtra = (addon: AddOn) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === addon.id);
      if (existing) {
        return prev.map((item) =>
          item.id === addon.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: addon.id,
          productId: addon.id,
          name: addon.name,
          unitPrice: addon.price,
          quantity: 1,
          accentColor: addon.accentColor,
          variantSummary: addon.note,
        },
      ];
    });
    showToast(`تمت إضافة «${addon.name}» للسلة`);
  };

  const handleAddCustomTray = (
    selected: { name: string; count: number; color: string; image?: string }[],
    unitPrice: number
  ) => {
    const signature = selected
      .map((f) => `${f.name}:${f.count}`)
      .sort()
      .join('|');
    const trayId = `custom-tray-${signature}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === trayId);
      if (existing) {
        return prev.map((item) =>
          item.id === trayId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: trayId,
          productId: 'family-tray-custom',
          name: 'صينية العيلة المخصصة (٤ أطباق)',
          unitPrice,
          quantity: 1,
          image: selected[0]?.image,
          accentColor: '#155E63',
          variantSummary: 'شاملة عيش بلدي وطحينة وبصل أخضر وليمون مجاناً',
          customItems: selected,
        },
      ];
    });
    setCartOpen(true);
  };

  const handleDecrementFromCard = (productId: string) => {
    setCart((prev) => {
      const target = [...prev].reverse().find((item) => item.productId === productId);
      if (!target) return prev;
      return prev
        .map((item) =>
          item.id === target.id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0);
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <div id="top" className="min-h-screen bg-transparent text-ink">
      <Header cartCount={totalCartCount} onOpenCart={() => setCartOpen(true)} />

      <main>
        {/* Elevated Editorial Hero Section */}
        <section className="mx-auto max-w-[1200px] px-5 pt-9 pb-14 sm:px-8 lg:pt-12 lg:pb-16">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-5">
              <div className="mb-3 -mr-2 flex items-center">
                <MemoLogo size="lg" />
              </div>
              <p className="mb-2 text-xs font-medium text-sea">
                فسيخ نبروهي · رنجة هولندي مدخنة · الدقي ومصر الجديدة
              </p>
              <h1 className="text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.2] font-bold text-ink">
                أصالة الفسيخ والرنجة بنظافة بيتي وتغليف محكم
              </h1>
              <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-muted">
                اختر الوزن ودرجة الملوحة المناسبة لك، ويصلك طلبك مخلي وجاهز للأكل مع
                الطحينة والليمون والبصل الأخضر والعيش البلدي في الموعد الذي تحدده.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#menu"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-sea px-6 py-2.5 text-sm font-semibold text-canvas transition-colors duration-150 hover:bg-sea-hover whitespace-nowrap shrink-0"
                >
                  <span>تصفح القائمة واطلب</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#trays"
                  className="inline-flex min-h-[44px] items-center py-2 text-sm font-medium text-ink underline decoration-line underline-offset-8 transition-colors hover:decoration-sea whitespace-nowrap shrink-0"
                >
                  كوّن صينية العيلة (خصم ١٢٪)
                </a>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-line bg-surface lg:col-span-7">
              <div className="aspect-[16/10] w-full lg:h-full lg:min-h-[430px]">
                <DishImage
                  src={HERO_IMAGE}
                  alt="سفرة فسيخ ورنجة مصرية مع ليمون وبصل أخضر وفجل وطحينة وعيش بلدي"
                  accentColor="#D4AE58"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-6 pt-14 pb-5">
                <p className="text-sm font-semibold text-white">
                  تجهيز طازج يومياً عند الطلب
                </p>
                <p className="mt-0.5 text-xs text-white/85">
                  توصيل داخل القاهرة والجيزة في علب محكمة الغلق · مجاني للطلبات فوق ٩٠٠ ج.م
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
            <div>
              <p className="text-sm font-semibold text-ink">اختيار الوزن والملوحة</p>
              <p className="mt-1 text-xs text-muted">
                ربع، نصف، أو كيلو كامل — ملح خفيف زبدة، مظبوط، أو تقيل.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">تنظيف وخلي محكم التغليف</p>
              <p className="mt-1 text-xs text-muted">
                يُجهز لحظة طلبك ويصلك بعلب مفرغة تمنع تسرب الروائح.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">تحديد موعد الاستلام أو التوصيل</p>
              <p className="mt-1 text-xs text-muted">
                اطلب الآن أو احجز مسبقاً لجمعات نهاية الأسبوع والمناسبات.
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Menu Section */}
        <section id="menu" className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:py-20">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="mb-2 text-xs font-medium text-sea">أطباقنا الطازجة يومياً</p>
              <h2 className="text-3xl font-semibold text-ink sm:text-4xl">
                قائمة الفسيخ والرنجة
              </h2>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div
                role="tablist"
                aria-label="تصفية القائمة"
                className="flex flex-wrap items-center gap-1 rounded-lg bg-surface p-1"
              >
                {CATEGORIES.map((category) => {
                  const active = activeCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(category.id)}
                      className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-canvas text-ink shadow-xs'
                          : 'text-muted hover:text-ink'
                      }`}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>

              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث عن صنف..."
                  aria-label="البحث في قائمة المطعم"
                  className="h-11 w-full rounded-lg border border-line bg-canvas pr-9 pl-3 text-sm text-ink placeholder:text-muted/70 focus:border-sea focus:outline-none sm:w-52"
                />
              </div>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-xl border border-line bg-surface px-6 py-14 text-center">
              <p className="text-base font-semibold text-ink">
                لا توجد أصناف مطابقة لبحثك
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="mt-4 min-h-[40px] rounded-lg border border-line bg-canvas px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                عرض كل القائمة
              </button>
            </div>
          ) : (
            <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => {
                const qtyInCart = getProductCartQty(product.id);
                return (
                  <article
                    key={product.id}
                    className="group flex h-full flex-col transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    {product.isTrayBuilder ? (
                      <a
                        href="#trays"
                        className="block aspect-[4/3] overflow-hidden rounded-xl bg-surface"
                        aria-label="الانتقال لتكوين صينية العيلة"
                      >
                        <CustomTrayIllustration />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="block aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface text-right focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sea"
                        aria-label={`عرض تفاصيل وخيارات ${product.name}`}
                      >
                        <DishImage
                          src={product.image}
                          alt={product.name}
                          accentColor={product.accentColor}
                          className="transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </button>
                    )}

                    <div className="mt-4 flex flex-1 flex-col">
                      <p className="text-xs text-muted">
                        {product.categoryLabel}
                        {product.saltLevel ? ` · ${product.saltLevel}` : ''}
                        {product.kicker && product.kicker !== product.saltLevel
                          ? ` · ${product.kicker}`
                          : ''}
                      </p>

                      {product.isTrayBuilder ? (
                        <a
                          href="#trays"
                          className="mt-1 font-display text-xl font-semibold text-ink transition-colors hover:text-sea"
                        >
                          {product.name}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          className="mt-1 text-right font-display text-xl font-semibold text-ink transition-colors hover:text-sea"
                        >
                          {product.name}
                        </button>
                      )}

                      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">
                        {product.note}
                      </p>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-line pt-3.5">
                        <div className="flex flex-col">
                          <span className="text-base font-semibold tabular-nums text-ink">
                            {product.isTrayBuilder ? 'يبدأ من ' : ''}
                            {formatPrice(product.price)}
                          </span>
                          <span className="text-[11px] text-muted">{product.unitLabel}</span>
                        </div>

                        {product.isTrayBuilder ? (
                          <a
                            href="#trays"
                            className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-line bg-canvas px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-sea hover:bg-sea hover:text-canvas whitespace-nowrap shrink-0"
                          >
                            كوّن صينيتك
                          </a>
                        ) : qtyInCart > 0 ? (
                          <div className="inline-flex h-10 items-center rounded-lg border border-sea bg-sea-soft">
                            <button
                              type="button"
                              onClick={() => handleDecrementFromCard(product.id)}
                              aria-label={`إنقاص كمية ${product.name}`}
                              className="flex h-full w-9 items-center justify-center rounded-r-lg text-sea transition-colors hover:bg-sea hover:text-canvas"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[2rem] text-center text-sm font-semibold tabular-nums text-sea">
                              {qtyInCart.toLocaleString('ar-EG')}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleAddToCart(product, 1)}
                              aria-label={`زيادة كمية ${product.name}`}
                              className="flex h-full w-9 items-center justify-center rounded-l-lg text-sea transition-colors hover:bg-sea hover:text-canvas"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 shrink-0">
                            {product.supportsOptions && (
                              <button
                                type="button"
                                onClick={() => setSelectedProduct(product)}
                                title="اختيار الوزن والملوحة"
                                aria-label={`خيارات الوزن والملوحة لـ ${product.name}`}
                                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-canvas text-muted transition-colors hover:border-sea hover:text-sea"
                              >
                                <SlidersHorizontal className="h-4 w-4" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleAddToCart(product, 1)}
                              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-sea px-3.5 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-sea-hover whitespace-nowrap shrink-0"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>أضف للسلة</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Clean Add-ons Strip */}
          <div className="mt-16 border-t border-line pt-12">
            <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium text-sea">إضافات السفرة</p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                  كمّل أكلتك بالطحينة والخضرة والعيش
                </h3>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {EXTRAS_ADDONS.map((addon) => {
                const qty = cart.find((item) => item.id === addon.id)?.quantity ?? 0;
                return (
                  <div
                    key={addon.id}
                    className="flex items-center justify-between gap-4 rounded-xl border border-line bg-canvas px-4 py-3.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">{addon.name}</p>
                      <p className="mt-0.5 text-xs text-muted tabular-nums">
                        {addon.note} · {formatPrice(addon.price)}
                      </p>
                    </div>
                    {qty > 0 ? (
                      <div className="inline-flex h-9 items-center rounded-lg border border-sea bg-sea-soft shrink-0">
                        <button
                          type="button"
                          onClick={() => handleUpdateQty(addon.id, -1)}
                          aria-label={`إنقاص ${addon.name}`}
                          className="flex h-full w-8 items-center justify-center rounded-r-lg text-sea hover:bg-sea hover:text-canvas"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[1.5rem] text-center text-xs font-semibold tabular-nums text-sea">
                          {qty.toLocaleString('ar-EG')}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleUpdateQty(addon.id, 1)}
                          aria-label={`زيادة ${addon.name}`}
                          className="flex h-full w-8 items-center justify-center rounded-l-lg text-sea hover:bg-sea hover:text-canvas"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleAddExtra(addon)}
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-sea hover:bg-sea hover:text-canvas whitespace-nowrap shrink-0"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>أضف</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Family Tray Builder */}
        <FeastBuilder onAddCustomTray={handleAddCustomTray} />

        {/* Craftsmanship, Testimonials & Quick FAQ */}
        <section id="story" className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="mb-2 text-xs font-medium text-sea">سر الصنعة</p>
              <h2 className="text-3xl font-semibold text-ink sm:text-4xl">
                نظافة وجودة قبل ما توصلك السفرة
              </h2>

              <div className="mt-8 divide-y divide-line border-t border-line">
                {CRAFT_STEPS.map((step) => (
                  <div key={step.number} className="flex gap-5 py-6">
                    <span className="font-display text-2xl font-semibold text-sea tabular-nums shrink-0">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-sans text-base font-semibold text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 max-w-[54ch] text-sm leading-relaxed text-muted">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-10 lg:col-span-6 lg:border-r lg:border-line lg:pr-10">
              <div className="space-y-6">
                {TESTIMONIALS.map((item) => (
                  <figure key={item.author} className="space-y-2.5">
                    <blockquote className="text-base leading-relaxed text-ink">
                      «{item.quote}»
                    </blockquote>
                    <figcaption className="text-xs text-muted">
                      <span className="font-semibold text-ink">{item.author}</span>
                      <span> · {item.context}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>

              {/* Clean FAQ accordion */}
              <div className="border-t border-line pt-6">
                <p className="mb-3 text-xs font-medium text-sea">أسئلة شائعة</p>
                <div className="divide-y divide-line border-y border-line">
                  {FAQS.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={faq.q}>
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="flex min-h-[48px] w-full items-center justify-between gap-4 py-3 text-right text-sm font-semibold text-ink transition-colors hover:text-sea"
                        >
                          <span>{faq.q}</span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-sea' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        {isOpen && (
                          <p className="pb-4 text-sm leading-relaxed text-muted">
                            {faq.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Deep Abyss Ocean Footer */}
      <footer
        id="locations"
        className="border-t border-line/80 bg-[#041219]/90 text-ink backdrop-blur-sm"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <MemoLogo variant="footer" size="sm" />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
                مطعم ميمو للفسيخ والرنجة والملوحة. أسماك مملحة ومدخنة بعناية ونظافة وتوصيل
                محكم التغليف في الموعد الذي تختاره.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 md:col-span-8">
              {BRANCHES.map((branch) => (
                <div key={branch.id}>
                  <h3 className="font-sans text-sm font-semibold text-ink">
                    {branch.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{branch.address}</p>
                  <p className="mt-1 text-xs text-muted/80">{branch.hours}</p>
                  <p className="mt-2 text-sm tabular-nums text-sea" dir="ltr">
                    {branch.phone}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
            <p>© ٢٠٢٦ مطعم ميمو للفسيخ والرنجة. جميع الحقوق محفوظة.</p>
            <div className="flex items-center gap-6">
              <a href="#menu" className="transition-colors hover:text-sea">
                القائمة
              </a>
              <a href="#trays" className="transition-colors hover:text-sea">
                كوّن صينيتك
              </a>
              <a href="#story" className="transition-colors hover:text-sea">
                سر الصنعة
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Non-blocking add-to-cart confirmation toast */}
      {toastMessage && !cartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-4 rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink shadow-xl"
        >
          <span className="whitespace-nowrap">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="text-xs font-semibold text-sea underline underline-offset-4 whitespace-nowrap hover:text-sea-hover"
          >
            عرض السلة
          </button>
        </div>
      )}

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onAddExtra={handleAddExtra}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
