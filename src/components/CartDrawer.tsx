import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Minus,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  BRANCHES,
  DELIVERY_FEE,
  DELIVERY_TIME_SLOTS,
  EXTRAS_ADDONS,
  FREE_DELIVERY_THRESHOLD,
  PICKUP_TIME_SLOTS,
  formatPrice,
  getUpcomingDates,
} from '../data/menu';
import { AddOn, CartItem, OrderReceipt } from '../types';
import { DishImage, DishTokenSvg } from './DishVisual';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onAddExtra: (addon: AddOn) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onAddExtra,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [mode, setMode] = useState<'delivery' | 'pickup'>('delivery');
  const [branchId, setBranchId] = useState(BRANCHES[0].id);
  const upcomingDates = useMemo(() => getUpcomingDates(), []);
  const [selectedDate, setSelectedDate] = useState(() => upcomingDates[0]?.value ?? '');
  const [selectedTime, setSelectedTime] = useState(DELIVERY_TIME_SLOTS[0]);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  const timeSlots = mode === 'delivery' ? DELIVERY_TIME_SLOTS : PICKUP_TIME_SLOTS;

  useEffect(() => {
    setSelectedTime(mode === 'delivery' ? DELIVERY_TIME_SLOTS[0] : PICKUP_TIME_SLOTS[0]);
  }, [mode]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open && step === 'confirmed') return;
    if (open && items.length === 0 && step === 'checkout') {
      setStep('cart');
    }
  }, [open, items.length, step]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const isFreeDelivery = mode === 'pickup' || subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee = items.length === 0 || isFreeDelivery ? 0 : DELIVERY_FEE;
  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));

  const selectedDateLabel =
    upcomingDates.find((d) => d.value === selectedDate)?.label ?? selectedDate;

  const handleClose = () => {
    onClose();
    if (step === 'confirmed') {
      window.setTimeout(() => {
        setStep('cart');
        setReceipt(null);
        setCopied(false);
      }, 200);
    }
  };

  const handleCopyOrderNumber = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(`#${receipt.orderNumber}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmitOrder = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = customerName.trim();
    const trimmedPhone = phone.trim();
    const trimmedAddress = address.trim();

    if (trimmedName.length < 2) {
      setError('يرجى إدخال الاسم الكامل.');
      return;
    }
    if (trimmedPhone.length < 8) {
      setError('يرجى إدخال رقم هاتف صحيح للتواصل.');
      return;
    }
    if (mode === 'delivery' && trimmedAddress.length < 5) {
      setError('يرجى إدخال عنوان التوصيل بالتفصيل.');
      return;
    }

    setError('');
    const branch = BRANCHES.find((b) => b.id === branchId) ?? BRANCHES[0];
    const orderNum = `${2040 + Math.floor(Math.random() * 900)}`;

    const newReceipt: OrderReceipt = {
      orderNumber: orderNum,
      customerName: trimmedName,
      phone: trimmedPhone,
      mode,
      destination: mode === 'delivery' ? trimmedAddress : branch.name,
      scheduledDate: selectedDateLabel,
      scheduledTime: selectedTime,
      orderNotes: orderNotes.trim() || undefined,
      items: items.map((item) => ({ ...item })),
      subtotal,
      deliveryFee,
      total,
      createdAt: new Intl.DateTimeFormat('ar-EG', {
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date()),
    };

    setReceipt(newReceipt);
    setStep('confirmed');
    setOrderNotes('');
    onClearCart();
  };

  const suggestedExtras = EXTRAS_ADDONS.filter(
    (addon) => !items.some((item) => item.id === addon.id)
  ).slice(0, 3);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="عربة التسوق وإتمام الطلب"
      onClick={handleClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-r border-line bg-canvas shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-6">
          <h2 className="font-display text-xl font-semibold text-ink">
            {step === 'cart'
              ? 'عربة التسوق'
              : step === 'checkout'
                ? 'تأكيد الطلب والموعد'
                : 'تم تأكيد طلبك'}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="إغلاق عربة التسوق"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && receipt ? (
            <div className="space-y-5">
              <div className="flex flex-col items-start gap-2.5 border-b border-line pb-5">
                <CheckCircle2 className="h-9 w-9 text-sea" aria-hidden="true" />
                <div className="flex w-full items-center justify-between gap-2">
                  <h3 className="text-2xl font-semibold text-ink tabular-nums">
                    طلب رقم #{receipt.orderNumber}
                  </h3>
                  <button
                    type="button"
                    onClick={handleCopyOrderNumber}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1 text-xs font-medium text-ink transition-colors hover:border-sea hover:text-sea whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>تم النسخ</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>نسخ الرقم</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-sm leading-relaxed text-muted">
                  شكراً لك يا {receipt.customerName}. تم تسجيل طلبك بنجاح وسيبدأ تجهيزه وخليه
                  بتغليف محكم قبل موعدك مباشرة.
                </p>
              </div>

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-muted">طريقة الاستلام</span>
                  <span className="font-medium text-ink">
                    {receipt.mode === 'delivery' ? 'توصيل للمنزل' : 'استلام من الفرع'}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-muted">
                    {receipt.mode === 'delivery' ? 'العنوان' : 'الفرع'}
                  </span>
                  <span className="max-w-[60%] text-left font-medium text-ink">
                    {receipt.destination}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-muted">اليوم</span>
                  <span className="font-medium text-ink">{receipt.scheduledDate}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-muted">الموعد</span>
                  <span className="font-medium text-ink tabular-nums">
                    {receipt.scheduledTime}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-muted">الهاتف</span>
                  <span className="font-medium text-ink tabular-nums" dir="ltr">
                    {receipt.phone}
                  </span>
                </div>
                {receipt.orderNotes && (
                  <div className="flex justify-between gap-4">
                    <span className="text-muted">ملاحظات</span>
                    <span className="max-w-[60%] text-left text-xs text-ink">
                      {receipt.orderNotes}
                    </span>
                  </div>
                )}
              </div>

              <div className="border-t border-line pt-4">
                <p className="mb-3 text-xs font-semibold text-muted">ملخص الأصناف</p>
                <ul className="space-y-2 text-sm">
                  {receipt.items.map((item) => (
                    <li key={item.id} className="flex justify-between gap-3 text-ink">
                      <span className="min-w-0">
                        <span className="tabular-nums">
                          {item.name} × {item.quantity.toLocaleString('ar-EG')}
                        </span>
                        {item.variantSummary && (
                          <span className="block text-[11px] text-muted">
                            {item.variantSummary}
                          </span>
                        )}
                      </span>
                      <span className="tabular-nums font-medium shrink-0">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex justify-between border-t border-line pt-3 text-base font-semibold text-ink">
                  <span>الإجمالي عند الاستلام</span>
                  <span className="tabular-nums">{formatPrice(receipt.total)}</span>
                </div>
              </div>
            </div>
          ) : step === 'cart' ? (
            items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <p className="font-display text-xl font-semibold text-ink">
                  السلة فارغة حالياً
                </p>
                <p className="mt-2 max-w-xs text-sm text-muted">
                  اختر ما تحب من الفسيخ والرنجة والسلطات والبطارخ أو كوّن صينية العيلة.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-6 min-h-[42px] rounded-lg bg-sea px-5 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-sea-hover"
                >
                  تصفح القائمة
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="rounded-lg bg-surface p-3.5">
                  <p className="text-xs font-medium text-ink">
                    {subtotal >= FREE_DELIVERY_THRESHOLD
                      ? 'طلبك مؤهل للتوصيل المجاني داخل القاهرة والجيزة.'
                      : `أضف ${formatPrice(remainingForFree)} للحصول على توصيل مجاني.`}
                  </p>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line">
                    <div
                      className="h-full origin-right rounded-full bg-sea transition-transform duration-200"
                      style={{ transform: `scaleX(${progressPct / 100})` }}
                    />
                  </div>
                </div>

                <ul className="divide-y divide-line">
                  {items.map((item) => (
                    <li key={item.id} className="flex gap-3.5 py-4 first:pt-1">
                      <div className="flex h-18 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface">
                        {item.image ? (
                          <DishImage
                            src={item.image}
                            alt={item.name}
                            accentColor={item.accentColor}
                          />
                        ) : (
                          <DishTokenSvg color={item.accentColor} size={46} />
                        )}
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="truncate font-sans text-sm font-semibold text-ink">
                              {item.name}
                            </h3>
                            <p className="text-xs text-muted tabular-nums">
                              {formatPrice(item.unitPrice)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`حذف ${item.name}`}
                            className="p-1 text-muted transition-colors hover:text-sea"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        {item.variantSummary && (
                          <p className="mt-1 text-[11px] leading-relaxed text-muted">
                            {item.variantSummary}
                          </p>
                        )}

                        {item.customItems && item.customItems.length > 0 && (
                          <p className="mt-1 text-[11px] leading-relaxed text-muted">
                            {item.customItems
                              .map((f) => `${f.name} (${f.count.toLocaleString('ar-EG')})`)
                              .join(' · ')}
                          </p>
                        )}

                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex h-8 items-center rounded-md border border-line bg-surface">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, -1)}
                              aria-label="إنقاص الكمية"
                              className="flex h-full w-8 items-center justify-center text-ink hover:text-sea"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[1.75rem] text-center text-xs font-semibold tabular-nums text-ink">
                              {item.quantity.toLocaleString('ar-EG')}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, 1)}
                              aria-label="زيادة الكمية"
                              className="flex h-full w-8 items-center justify-center text-ink hover:text-sea"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold tabular-nums text-ink">
                            {formatPrice(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Quick one-tap add-on upsell inside cart */}
                {suggestedExtras.length > 0 && (
                  <div className="border-t border-line pt-4">
                    <p className="mb-2.5 text-xs font-semibold text-ink">
                      كمّل سفرتك بإضافات طازجة
                    </p>
                    <div className="space-y-2">
                      {suggestedExtras.map((addon) => (
                        <div
                          key={addon.id}
                          className="flex items-center justify-between gap-3 rounded-lg bg-surface px-3 py-2"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-xs font-medium text-ink">
                              {addon.name}
                            </p>
                            <p className="text-[11px] text-muted tabular-nums">
                              {formatPrice(addon.price)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onAddExtra(addon)}
                            className="inline-flex min-h-[32px] items-center gap-1 rounded-md border border-line bg-canvas px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-sea hover:bg-sea hover:text-canvas whitespace-nowrap shrink-0"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                            <span>إضافة</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          ) : (
            <form id="order-checkout-form" onSubmit={handleSubmitOrder} className="space-y-5">
              <div>
                <p className="mb-2 text-xs font-semibold text-ink">طريقة الاستلام</p>
                <div className="grid grid-cols-2 gap-1 rounded-lg bg-surface p-1">
                  <button
                    type="button"
                    onClick={() => setMode('delivery')}
                    className={`min-h-[40px] rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                      mode === 'delivery'
                        ? 'bg-canvas text-ink shadow-xs'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    توصيل للمنزل
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('pickup')}
                    className={`min-h-[40px] rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                      mode === 'pickup'
                        ? 'bg-canvas text-ink shadow-xs'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    استلام من الفرع
                  </button>
                </div>
              </div>

              <div className="space-y-3 border-t border-line pt-4">
                <label className="block">
                  <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <Calendar className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                    <span>{mode === 'delivery' ? 'يوم التوصيل' : 'يوم الاستلام'}</span>
                  </span>
                  <select
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="h-11 w-full rounded-lg border border-line bg-canvas px-3 text-sm text-ink focus:border-sea focus:outline-none"
                  >
                    {upcomingDates.map((d) => (
                      <option key={d.value} value={d.value}>
                        {d.label}
                      </option>
                    ))}
                  </select>
                </label>

                <div>
                  <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <Clock className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                    <span>{mode === 'delivery' ? 'موعد التوصيل' : 'موعد الاستلام'}</span>
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`min-h-[40px] rounded-lg border px-2.5 py-2 text-xs font-medium tabular-nums transition-colors ${
                          selectedTime === slot
                            ? 'border-sea bg-sea-soft text-sea'
                            : 'border-line bg-canvas text-muted hover:border-ink hover:text-ink'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-3 border-t border-line pt-4">
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-ink">الاسم الكامل</span>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="مثال: مريم عبد الرؤوف"
                    className="h-11 w-full rounded-lg border border-line bg-canvas px-3 text-sm text-ink placeholder:text-muted/60 focus:border-sea focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-ink">رقم الهاتف</span>
                  <input
                    type="tel"
                    required
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="010 1234 5678"
                    className="h-11 w-full rounded-lg border border-line bg-canvas px-3 text-right text-sm text-ink tabular-nums placeholder:text-muted/60 focus:border-sea focus:outline-none"
                  />
                </label>

                {mode === 'delivery' ? (
                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-ink">
                      عنوان التوصيل بالتفصيل
                    </span>
                    <textarea
                      required
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="المنطقة، اسم الشارع، رقم العمارة والشقة"
                      className="w-full rounded-lg border border-line bg-canvas p-3 text-sm text-ink placeholder:text-muted/60 focus:border-sea focus:outline-none"
                    />
                  </label>
                ) : (
                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-ink">
                      اختر فرع الاستلام
                    </span>
                    <select
                      value={branchId}
                      onChange={(e) => setBranchId(e.target.value)}
                      className="h-11 w-full rounded-lg border border-line bg-canvas px-3 text-sm text-ink focus:border-sea focus:outline-none"
                    >
                      {BRANCHES.map((branch) => (
                        <option key={branch.id} value={branch.id}>
                          {branch.name} — {branch.address}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-ink">
                    ملاحظات إضافية (اختياري)
                  </span>
                  <input
                    type="text"
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="مثال: بدون شطة، ليمون زيادة..."
                    className="h-11 w-full rounded-lg border border-line bg-canvas px-3 text-sm text-ink placeholder:text-muted/60 focus:border-sea focus:outline-none"
                  />
                </label>
              </div>

              <p className="text-xs text-muted">
                الدفع نقداً أو بالبطاقة عند الاستلام. جميع الطلبات تصلك بتغليف محكم يمنع تسرب
                الروائح.
              </p>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-sea-soft px-3 py-2 text-xs font-medium text-sea"
                >
                  {error}
                </p>
              )}
            </form>
          )}
        </div>

        {step !== 'confirmed' && items.length > 0 && (
          <div className="border-t border-line bg-canvas px-6 py-4">
            <div className="mb-3 space-y-1 text-sm">
              <div className="flex justify-between text-muted">
                <span>المجموع الفرعي</span>
                <span className="tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>رسوم التوصيل</span>
                <span className="tabular-nums">
                  {deliveryFee === 0 ? 'مجاني' : formatPrice(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between pt-1 text-base font-semibold text-ink">
                <span>الإجمالي</span>
                <span className="tabular-nums">{formatPrice(total)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => {
                  setError('');
                  setStep('checkout');
                }}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-sea px-5 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-sea-hover"
              >
                متابعة وتحديد الموعد
              </button>
            ) : (
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="min-h-[44px] rounded-lg border border-line bg-canvas px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink whitespace-nowrap"
                >
                  رجوع
                </button>
                <button
                  type="submit"
                  form="order-checkout-form"
                  className="flex min-h-[44px] flex-1 items-center justify-center rounded-lg bg-sea px-5 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-sea-hover whitespace-nowrap"
                >
                  تأكيد الطلب ({formatPrice(total)})
                </button>
              </div>
            )}
          </div>
        )}

        {step === 'confirmed' && (
          <div className="border-t border-line bg-canvas px-6 py-4">
            <button
              type="button"
              onClick={handleClose}
              className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-ink/90"
            >
              العودة إلى القائمة
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
