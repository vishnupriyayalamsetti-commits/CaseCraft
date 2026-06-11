/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Brand {
  id: string;
  name: string;
  logo: string; // Dynamic icon reference or initials
}

export interface PhoneModel {
  id: string;
  brandId: string;
  name: string;
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  badge: string;
  image: string; // URL or background gradient styling
}

export interface CaseColor {
  id: string;
  name: string;
  hex: string;
}

/**
 * Represents a signature case design.
 * These designs can be crafted for ANY selected phone model.
 */
export interface CaseDesign {
  id: string;
  name: string;
  collectionId: string;
  description: string;
  price: number;
  rating: number;
  reviewsCount: number;
  materials: string[];
  protectionLevel: 'Sleek' | 'Balanced' | 'Heavy Duty' | 'Maximum';
  features: string[];
  colors: CaseColor[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
  avatar?: string;
  model: string;
}

export interface CartItem {
  id: string; // composite key: designId-brandId-modelId-colorId
  design: CaseDesign;
  brand: Brand;
  model: PhoneModel;
  color: CaseColor;
  quantity: number;
  priceAtPurchase: number;
}

export interface WishlistItem {
  id: string; // composite key
  design: CaseDesign;
  brand: Brand;
  model: PhoneModel;
  color: CaseColor;
}

export enum OrderStatus {
  Processing = 'Processing',
  Shipped = 'Shipped',
  InTransit = 'In Transit',
  Delivered = 'Delivered',
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  totalPrice: number;
  status: OrderStatus;
  trackingNumber: string;
  shippingAddress: {
    fullName: string;
    email: string;
    addressLine: string;
    city: string;
    postalCode: string;
    country: string;
    paymentMethod: string;
  };
}

export interface UserAccount {
  name: string;
  email: string;
  addressLine?: string;
  city?: string;
  postalCode?: string;
  orderHistory: Order[];
}
