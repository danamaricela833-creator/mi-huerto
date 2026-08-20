export type ProductCategory = 'medicinales' | 'frutales' | 'comida_verde';

export interface Product {
  id: string;
  name: string;
  shuarName?: string;
  category: ProductCategory;
  price: number;
  unit: string;
  stock: number;
  description: string;
  traditionalUses: string;
  benefits: string[];
  originCommunity: string;
  preparationMethod?: string;
  imageUrl: string;
  featured?: boolean;
  isActive: boolean;
  weightGrams: number;
  createdAt: string;
  updatedAt: string;
}

export type OrderStatus = 'pendiente' | 'en_preparacion' | 'enviado' | 'en_transito' | 'entregado' | 'cancelado';

export type DestinationType = 'nacional' | 'internacional';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  unit: string;
  imageUrl: string;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  destinationType: DestinationType;
  country: string;
  provinceOrState: string;
  city: string;
  streetAddress: string;
  postalCode?: string;
  referenceNotes?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customer: ShippingAddress;
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  total: number;
  currency: string;
  status: OrderStatus;
  paymentMethod: 'transferencia' | 'tarjeta_stripe' | 'contra_entrega' | 'paypal';
  paymentStatus: 'pendiente' | 'completado' | 'en_verificacion';
  trackingNumber?: string;
  carrier?: string;
  estimatedDeliveryDate?: string;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  logoUrl: string;
  aboutUsText: string;
  shuarHeritageText: string;
  contactEmail: string;
  contactPhone: string;
  whatsappNumber: string;
  officeLocation: {
    title: string;
    address: string;
    city: string;
    province: string;
    country: string;
    lat: number;
    lng: number;
    hours: string;
  };
  shippingRates: {
    nacionalBase: number;
    nacionalPerKg: number;
    nacionalLocalFreeThreshold: number;
    internacionalAmericasBase: number;
    internacionalAmericasPerKg: number;
    internacionalGlobalBase: number;
    internacionalGlobalPerKg: number;
  };
  featuredNotice: string;
}

export interface ShippingCalculation {
  destinationType: DestinationType;
  country: string;
  provinceOrState: string;
  weightKg: number;
  shippingCost: number;
  currency: string;
  courier: string;
  estimatedDays: string;
  freeShippingApplied: boolean;
}
