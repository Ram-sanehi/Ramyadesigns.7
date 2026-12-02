export type DressSize = "XS" | "S" | "M" | "L" | "XL" | "Custom" | "Standard" | "One Size";

export interface CustomMeasurements {
  bust?: number;
  waist?: number;
  hips?: number;
  height?: number;
  shoulder?: number;
  notes?: string;
}

export interface ProductVariant {
  id: string;
  productId: string;
  size: DressSize;
  sku: string;
  stockQuantity: number;
  additionalPriceInr: number;
}

export interface ProductImage {
  id: string;
  imageUrl: string;
  altText?: string;
  displayOrder: number;
  isPrimary: boolean;
}

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  collectionId?: string;
  collectionName?: string;
  name: string;
  slug: string;
  tagline?: string;
  description: string;
  craftsmanshipDetails?: string;
  washCare?: string;
  basePriceInr: number;
  discountedPriceInr?: number;
  isCustomizable: boolean;
  isFeatured: boolean;
  isPublished: boolean;
  badge?: "New" | "Bestseller" | "Limited" | "Exclusive";
  images: ProductImage[];
  secondaryImageUrl?: string;
  colors?: ColorSwatch[];
  fabric?: string;
  occasion?: "Bridal" | "Festive" | "Party Wear" | "Casual" | "Cocktail" | "Everyday";
  category?: string;
  stockCount?: number;
  sizeStock?: Record<string, number>;
  tags?: string[];
  detailsList?: string[];
  shippingInfo?: string;
  variants?: ProductVariant[];
  createdAt?: string;
}

export interface AccessoryItem {
  id: string;
  name: string;
  priceInr: number;
  image: string;
  colorFamilies: string[];
  matchingDressSlugs?: string[];
  description?: string;
}

export interface Collection {
  id: string;
  title: string;
  slug: string;
  category?: "Bridal" | "Festive" | "Casual" | "Party Wear";
  tagline?: string;
  description: string;
  storyQuote?: string;
  bannerImageUrl: string;
  lookbookImages: string[];
  isFeatured: boolean;
  displayOrder: number;
  itemCount?: number;
}

export interface CartItem {
  id: string; // unique item id in cart
  productId: string;
  productName: string;
  slug: string;
  image: string;
  size: DressSize;
  color?: string;
  priceInr: number;
  quantity: number;
  customMeasurements?: CustomMeasurements;
  maxStock: number;
}

export interface Coupon {
  id?: string;
  code: string;
  discountType?: "percentage" | "flat";
  discountPercent?: number;
  discountAmount?: number;
  minOrderInr?: number;
  description: string;
  usageLimit?: number;
  usageCount?: number;
  isActive?: boolean;
  expiryDate?: string;
  createdAt?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  aspect: "tall" | "wide" | "square";
  description: string;
  client?: string;
}

export interface CustomerRecord {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  totalOrders: number;
  lifetimeSpendInr: number;
  lastOrderDate?: string;
  city?: string;
  state?: string;
  status: "VIP Customer" | "Repeat Customer" | "New Customer" | "VIP Patron" | "Repeat Patron" | "New Patron";
}

export interface StockIssue {
  productId: string;
  productName: string;
  size: DressSize;
  requested: number;
  available: number;
}

export interface StockCheckResult {
  ok: boolean;
  issues: StockIssue[];
}

export interface WishlistItem {
  productId: string;
  name: string;
  slug: string;
  image: string;
  priceInr: number;
  discountedPriceInr?: number;
  tagline?: string;
  stockCount?: number;
  addedAt: string;
}

export interface UserProfile {
  id: string;
  email: string;
  fullName?: string;
  phone?: string;
  role: "customer" | "admin";
  createdAt?: string;
}

export interface Address {
  id: string;
  userId: string;
  recipientName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  isDefault: boolean;
}

export type OrderStatus =
  | "placed"
  | "confirmed"
  | "in_stitching_preparing"
  | "tailoring_in_progress" // compatible alias
  | "quality_check"
  | "shipped"
  | "out_for_delivery"
  | "delivered"
  | "cancelled"
  | "return_requested"
  | "returned"
  | "refunded";

export interface OrderStatusHistory {
  id: string;
  orderId?: string;
  status: OrderStatus;
  title: string;
  description?: string;
  location?: string;
  createdAt?: string;
  timestamp?: string;
}

export interface OrderTrackingEvent extends OrderStatusHistory {
  timestamp: string;
}

export interface Payment {
  id: string;
  orderId: string;
  paymentMethod: "razorpay" | "cod";
  gatewayOrderId?: string;
  gatewayPaymentId?: string;
  amountInr: number;
  currency: string;
  status: "pending" | "captured" | "failed" | "refunded";
  capturedAt?: string;
  createdAt: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  slug: string;
  image: string;
  size: DressSize;
  color?: string;
  unitPriceInr: number;
  quantity: number;
  totalPriceInr: number;
  customMeasurements?: CustomMeasurements;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  items: OrderItem[];
  subtotalInr: number;
  discountInr: number;
  shippingFeeInr: number;
  taxInr?: number;
  totalInr: number;
  shippingAddress: Address;
  currentStatus: OrderStatus;
  paymentStatus: "pending" | "captured" | "failed" | "refunded";
  paymentMethod?: "razorpay" | "cod";
  razorpayPaymentId?: string;
  courierName?: string;
  trackingCarrier?: string; // alias
  trackingId?: string;
  trackingNumber?: string; // alias
  trackingUrl?: string;
  estimatedDelivery?: string;
  trackingEvents?: OrderStatusHistory[];
  statusHistory?: OrderStatusHistory[];
  cancelReason?: string;
  cancellationReason?: string;
  returnReason?: string;
  returnType?: "return" | "exchange";
  returnStatus?: "none" | "requested" | "approved" | "rejected";
  customerNotes?: string;
  createdAt: string;
  updatedAt?: string;
}
