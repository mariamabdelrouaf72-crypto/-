export type CategoryId = 'all' | 'feseekh' | 'renga' | 'salads' | 'trays';

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  price: number;
  unitLabel: string;
  note: string;
  description: string;
  kicker?: string;
  image?: string;
  accentColor: string;
  saltLevel?: 'ملح خفيف' | 'ملح مظبوط' | 'ملح متوسط';
  ingredients: string[];
  servingNote: string;
  weightGrams: number;
  isTrayBuilder?: boolean;
  supportsOptions?: boolean;
}

export interface AddOn {
  id: string;
  name: string;
  note: string;
  price: number;
  accentColor: string;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  image?: string;
  accentColor: string;
  variantSummary?: string;
  customItems?: { name: string; count: number; color: string; image?: string }[];
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
}

export interface OrderReceipt {
  orderNumber: string;
  customerName: string;
  phone: string;
  mode: 'delivery' | 'pickup';
  destination: string;
  scheduledDate: string;
  scheduledTime: string;
  orderNotes?: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  createdAt: string;
}
