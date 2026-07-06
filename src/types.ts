export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  discount?: number; // percentage (e.g. 15 for 15% off)
  rating: number;
  reviewCount: number;
  sku: string;
  stock: number;
  description: string;
  longDescription: string;
  images: string[];
  specifications: { label: string; value: string }[];
  variants: { name: string; options: string[] }[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
}

export interface CartItem {
  id: string; // unique key for product + variant combination
  product: Product;
  quantity: number;
  selectedVariants: { [key: string]: string };
}

export type OrderStatus =
  | 'Pending'
  | 'Waiting Payment'
  | 'Paid'
  | 'Processing'
  | 'Shipped'
  | 'Completed'
  | 'Cancelled'
  | 'Refund';

export type PaymentStatus = 'Unpaid' | 'Pending' | 'Paid' | 'Failed';

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  province: string;
  city: string;
  district: string;
  postalCode: string;
  shippingMethod: string;
  shippingCost: number;
  orderNotes?: string;
  items: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    selectedVariants: { [key: string]: string };
    image: string;
  }[];
  subtotal: number;
  discount: number;
  voucherCode?: string;
  tax: number;
  grandTotal: number;
  status: OrderStatus;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  snapToken?: string;
  trackingNumber?: string;
  createdAt: string;
}

export interface Coupon {
  code: string;
  type: 'percent' | 'flat';
  value: number;
  minPurchase: number;
}

export interface SavedAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  address: string;
  province: string;
  city: string;
  district: string;
  postalCode: string;
  isDefault: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  savedAddresses: SavedAddress[];
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  tag?: string;
  image: string;
  link?: string;
  isActive: boolean;
}
