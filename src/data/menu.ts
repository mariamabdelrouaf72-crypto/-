import { Branch, CategoryId, Product } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_feseekh_feast_1797971100534.jpg';

export const FREE_DELIVERY_THRESHOLD = 900;
export const DELIVERY_FEE = 55;
export const TRAY_SIZE = 4;
export const TRAY_DISCOUNT_RATE = 0.12;

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'feseekh', label: 'فسيخ' },
  { id: 'renga', label: 'رنجة' },
  { id: 'salads', label: 'سلطات وبطارخ' },
  { id: 'trays', label: 'صواني العيلة' },
];

export const MENU_PRODUCTS: Product[] = [
  {
    id: 'feseekh-fillet',
    name: 'فسيخ مخلي زبدة',
    category: 'feseekh',
    categoryLabel: 'فسيخ',
    price: 390,
    unitLabel: 'نصف كيلو',
    kicker: 'الأكثر طلباً',
    saltLevel: 'ملح خفيف',
    note: 'بوري نبروهي مخلي بعناية بلحم وردي طري مع زيت وليمون.',
    description:
      'فسيخ بوري طازج مملّح على الطريقة الدمياطي الأصيلة بملح مظبوط وخفيف، يُخلى تماماً من الشوك والجلد وقت الطلب ويُقدّم مع زيت صافي وليمون بلدي وبصل أخضر.',
    image: '/src/assets/images/dish_feseekh_whole_1797971101680.jpg',
    accentColor: '#C57F7E',
    ingredients: ['سمك بوري نبروهي طازج', 'ملح بحري خشن', 'زيت نباتي نقي', 'ليمون بلدي', 'بصل أخضر'],
    servingNote: 'يُحفظ مبرداً ويُقدّم بدرجة حرارة الغرفة مع العيش البلدي الطازج.',
    weightGrams: 500,
    supportsOptions: true,
  },
  {
    id: 'renga-fillet',
    name: 'فيليه رنجة مدخنة',
    category: 'renga',
    categoryLabel: 'رنجة',
    price: 215,
    unitLabel: 'نصف كيلو',
    kicker: 'ملح مظبوط',
    saltLevel: 'ملح مظبوط',
    note: 'رنجة هولندي مدخنة ذهبية مخلية مع زيت زيتون وشرائح بصل.',
    description:
      'شرائح رنجة مدخنة عالية الجودة ذات لون ذهبي وطراوة مميزة، مخلية بالكامل ومُتبلة بلمسة زيت زيتون خفيفة مع حلقات بصل أحمر وبصل أخضر وليمون.',
    image: '/src/assets/images/dish_renga_fillet_1797971102841.jpg',
    accentColor: '#B8873E',
    ingredients: ['فيليه رنجة هولندي مدخنة', 'زيت زيتون خفيف', 'بصل أحمر وأخضر', 'شرائح ليمون'],
    servingNote: 'جاهزة للتقديم مباشرة دون أي تنظيف أو تجهيز.',
    weightGrams: 500,
    supportsOptions: true,
  },
  {
    id: 'renga-salad',
    name: 'سلطة رنجة بالطحينة',
    category: 'salads',
    categoryLabel: 'سلطات وبطارخ',
    price: 165,
    unitLabel: 'طبق ٤٠٠ جم',
    saltLevel: 'ملح خفيف',
    note: 'قطع رنجة مع طحينة كريمي، طماطم، فلفل، وبقدونس.',
    description:
      'أشهر أطباق السفرة المصرية: رنجة مدخنة مفتتة ممزوجة بطحينة سمسم بلدي ناعمة، مكعبات طماطم وفلفل رومي وبصل أحمر، مع رشة كمون وعصير ليمون وزيت زيتون.',
    image: '/src/assets/images/dish_renga_salad_1797971102643.jpg',
    accentColor: '#C99A2E',
    ingredients: ['رنجة مدخنة', 'طحينة سمسم بلدي', 'طماطم', 'فلفل أخضر', 'بصل أحمر', 'بقدونس وليمون'],
    servingNote: 'تُحضّر طازجة وقت الطلب لتحتفظ بنكهتها وقرمشة الخضار.',
    weightGrams: 400,
  },
  {
    id: 'sardine-melouha',
    name: 'سردين مملح بلدي',
    category: 'feseekh',
    categoryLabel: 'فسيخ',
    price: 185,
    unitLabel: 'نصف كيلو',
    saltLevel: 'ملح متوسط',
    note: 'سردين فضي متبل بالملح البحري والكمون والشطة الخفيفة.',
    description:
      'سردين بلدي مختار ومخلل بطريقة بيتي متوازنة مع ملح بحري خشن ولمسة كمون وشطة حمراء خفيفة، يُقدّم على ورق زبدة نظيف مع شرائح ليمون وزيت.',
    image: '/src/assets/images/dish_sardine_melouha_1797971102714.jpg',
    accentColor: '#6E858C',
    ingredients: ['سردين بلدي طازج', 'ملح بحري', 'كمون', 'فلفل أحمر شطة خفيفة', 'زيت وليمون'],
    servingNote: 'مثالي كمقبلات بجانب صواني الفسيخ والرنجة.',
    weightGrams: 500,
    supportsOptions: true,
  },
  {
    id: 'batarekh-roe',
    name: 'بطارخ رنجة مخلية',
    category: 'salads',
    categoryLabel: 'سلطات وبطارخ',
    price: 260,
    unitLabel: 'ربع كيلو',
    kicker: 'كمية محدودة',
    saltLevel: 'ملح خفيف',
    note: 'بطارخ مرملة منتقاة يدوياً في زيت زيتون بكر وليمون.',
    description:
      'أفخر أجزاء الرنجة المدخنة: بطارخ مرملة متماسكة منتقاة يدوياً، محفوظة في زيت زيتون بكر مع رشة فلفل أسود مجروش وتُقدّم مع الليمون والبصل الأخضر.',
    image: '/src/assets/images/dish_batarekh_1797971102806.jpg',
    accentColor: '#D49A2A',
    ingredients: ['بطارخ رنجة مدخنة مرملة', 'زيت زيتون بكر', 'فلفل أسود خشن', 'ليمون بلدي'],
    servingNote: 'تُقدّم باردة كمزة فاخرة على المائدة.',
    weightGrams: 250,
  },
  {
    id: 'family-tray-custom',
    name: 'صينية العيلة المخصصة',
    category: 'trays',
    categoryLabel: 'صواني العيلة',
    price: 836,
    unitLabel: '٤ أطباق',
    kicker: 'خصم ١٢٪',
    note: 'اختَر ٤ أطباق على ذوقك مع العيش والطحينة والبصل والليمون.',
    description:
      'صينية متكاملة للجمعات والمناسبات: اختَر ٤ أطباق من قائمتنا الطازجة واحصل على خصم فوري ١٢٪ بالإضافة إلى العيش البلدي، الطحينة، البصل الأخضر، الفجل، والليمون مجاناً.',
    accentColor: '#155E63',
    ingredients: ['٤ أطباق من اختيارك', 'عيش بلدي طازج', 'بولة طحينة سمسم', 'بصل أخضر وفجل', 'ليمون بلدي'],
    servingNote: 'تكفي من ٤ إلى ٦ أفراد في تغليف محكم يمنع تسرب الروائح.',
    weightGrams: 1850,
    isTrayBuilder: true,
  },
];

export const TRAY_ELIGIBLE_ITEMS: Product[] = MENU_PRODUCTS.filter((p) => !p.isTrayBuilder);

export const BESTSELLER_TRAY_IDS: string[] = [
  'feseekh-fillet',
  'renga-fillet',
  'renga-salad',
  'batarekh-roe',
];

export const CRAFT_STEPS = [
  {
    number: '٠١',
    title: 'توريد يومي من نبروه والبحر الأحمر',
    description:
      'نختار سمك البوري والسردين طازجاً بالحبة، ونتأكد من صفاء العين وتماسك اللحم قبل بدء التمليح.',
  },
  {
    number: '٠٢',
    title: 'تمليح مظبوط وتدخين طبيعي',
    description:
      'تمليح محسوب بالملح البحري الخشن يعطيك طعم الزبدة المتوازن بلا ملوحة حادة، مع رنجة مدخنة على نار هادئة.',
  },
  {
    number: '٠٣',
    title: 'تنظيف وخلي وقت الطلب بتغليف محكم',
    description:
      'تُخلى وتُجهز الأطباق عند طلبك مباشرة في علب محكمة الغلق، وتصلك مع الليمون والطحينة والخضرة الطازجة.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'الفسيخ فعلاً ملح خفيف وزبدة، والنظافة والتغليف المحكم خلوه يوصل البيت من غير أي ريحة.',
    author: 'دينا الشافعي',
    context: 'مصر الجديدة · طلب صينية العيلة',
  },
  {
    quote:
      'أحلى سلطة رنجة بالطحينة والبطارخ المرملة جربتها في القاهرة، والموعد وصل بالدقيقة يوم الجمعة.',
    author: 'طارق فهمي',
    context: 'المهندسين · زبون دائم',
  },
];

export const BRANCHES: Branch[] = [
  {
    id: 'dokki',
    name: 'فرع الدقي',
    address: '٢٨ شارع مصدق، بجوار ميدان المساحة، الجيزة',
    hours: 'يومياً من ١١:٠٠ صباحاً حتى ١١:٣٠ مساءً',
    phone: '02 3761 4820',
  },
  {
    id: 'heliopolis',
    name: 'فرع مصر الجديدة',
    address: '١٩ شارع بغداد، الكوربة، القاهرة',
    hours: 'يومياً من ١١:٠٠ صباحاً حتى ١٢:٠٠ منتصف الليل',
    phone: '02 2419 7305',
  },
];

export const WEIGHT_OPTIONS = [
  { id: 'quarter', label: 'ربع كيلو', grams: 250, multiplier: 0.55 },
  { id: 'half', label: 'نصف كيلو', grams: 500, multiplier: 1 },
  { id: 'full', label: 'كيلو كامل', grams: 1000, multiplier: 1.9, badge: 'توفير' },
];

export const SALT_OPTIONS = [
  { id: 'light', label: 'ملح خفيف (زبدة)' },
  { id: 'balanced', label: 'ملح مظبوط' },
  { id: 'classic', label: 'ملح تقيل تقليدي' },
];

export const PREP_OPTIONS = [
  { id: 'fillet', label: 'مخلي وجاهز للأكل' },
  { id: 'whole', label: 'سليم ومنظف' },
];

export const EXTRAS_ADDONS: {
  id: string;
  name: string;
  note: string;
  price: number;
  accentColor: string;
}[] = [
  {
    id: 'addon-tahini',
    name: 'بولة طحينة سمسم بلدي',
    note: 'بالكمون والليمون وزيت الزيتون',
    price: 35,
    accentColor: '#C9B48A',
  },
  {
    id: 'addon-bread',
    name: 'باكت عيش بلدي سخن',
    note: '٦ أرغفة طازجة',
    price: 20,
    accentColor: '#C49A68',
  },
  {
    id: 'addon-greens',
    name: 'ربطة بصل أخضر وفجل',
    note: 'مغسولة وجاهزة للتقديم',
    price: 25,
    accentColor: '#5B8249',
  },
  {
    id: 'addon-lemon',
    name: 'ليمون بلدي زيادة',
    note: '٦ حبات طازجة مقطعة أنصاف',
    price: 15,
    accentColor: '#C99A2E',
  },
  {
    id: 'addon-salad',
    name: 'سلطة طماطم بالكمون',
    note: 'طماطم وفلفل رومي وتتبيلة ليمون',
    price: 30,
    accentColor: '#B85A4A',
  },
  {
    id: 'addon-drink',
    name: 'ليمون بالنعناع مثلج',
    note: 'عبوة ٥٠٠ مل منعشة بعد الأكلة',
    price: 40,
    accentColor: '#4E8A78',
  },
];

export const FAQS = [
  {
    q: 'هل التغليف فعلاً يمنع تسرب الروائح؟',
    a: 'نعم، كل طلب يُغلف في علب مفرغة ومحكمة الغلق مع طبقة حماية مزدوجة قبل وضعه في الكيس الحراري المخصص للتوصيل.',
  },
  {
    q: 'إزاي أختار درجة الملوحة المناسبة؟',
    a: 'لو بتحب الطعم الطري الخفيف اختَر «ملح خفيف (زبدة)»، أما «ملح مظبوط» فهو التوازن الكلاسيكي اللي بيناسب معظم الأذواق.',
  },
  {
    q: 'هل يمكن تجهيز الطلب قبلها بيوم أو لجمعة يوم الجمعة؟',
    a: 'بالتأكيد. من داخل عربة التسوق تقدر تحدد اليوم والساعة المناسبة لك خلال ٤ أيام قادمة، ونجهّز الطلب طازجاً قبل موعدك مباشرة.',
  },
];

export const DELIVERY_TIME_SLOTS: string[] = [
  'أقرب وقت (٥٠ دقيقة)',
  '١٢:٠٠ م – ٢:٠٠ م',
  '٢:٠٠ م – ٤:٠٠ م',
  '٤:٠٠ م – ٦:٠٠ م',
  '٦:٠٠ م – ٨:٠٠ م',
  '٨:٠٠ م – ١٠:٠٠ م',
  '١٠:٠٠ م – ١١:٣٠ م',
];

export const PICKUP_TIME_SLOTS: string[] = [
  'خلال ٢٥ دقيقة',
  '١٢:٠٠ م – ١:٠٠ م',
  '٢:٠٠ م – ٣:٠٠ م',
  '٤:٠٠ م – ٥:٠٠ م',
  '٦:٠٠ م – ٧:٠٠ م',
  '٨:٠٠ م – ٩:٠٠ م',
  '١٠:٠٠ م – ١١:٠٠ م',
];

export function getUpcomingDates(): { value: string; label: string }[] {
  const days = [];
  const now = new Date();
  const weekdayFormatter = new Intl.DateTimeFormat('ar-EG', { weekday: 'long' });
  const dayMonthFormatter = new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long' });

  for (let i = 0; i < 4; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const iso = d.toISOString().split('T')[0];
    const shortLabel =
      i === 0
        ? `اليوم (${dayMonthFormatter.format(d)})`
        : i === 1
          ? `غداً (${dayMonthFormatter.format(d)})`
          : `${weekdayFormatter.format(d)} (${dayMonthFormatter.format(d)})`;
    days.push({ value: iso, label: shortLabel });
  }
  return days;
}

export function formatPrice(amount: number): string {
  return `${Math.round(amount).toLocaleString('ar-EG')} ج.م`;
}
