import { Timestamp } from '@firebase/firestore';
import { CartItem } from './CartTypes';
import { Address } from './AddressTypes';

export type OrderItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  size?: string;
  color?: string;
};

export type OrderDetails = {
  userId: string;
  id?: string;
  orderNumber: string;
  date: string;
  status: 'Delivered' | 'Processing' | 'Shipped' | 'Cancelled' | 'Accepted';
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: 'Paid' | 'Pending' | 'Failed' | 'Refunded';
  shippingAddress: Address
  trackingNumber?: string;
  estimatedDelivery?: string;
  createdAt: Timestamp;
  discount: number;
};

export interface Order {
  id: string;
  date: string;
  discount: number;
  estimatedDelivery: string;
  items: CartItem[];
  orderNumber: string;
  paymentMethod: string;
  paymentStatus: string;
  shipping: number;
  shippingAddress: Address;
  status: string;
  subtotal: number;
  tax: number;
  totalAmount: number;
  trackingNumber: string;
  userId: string;
  timestamp: Timestamp;
  createdAt?: Timestamp;
}

export interface OrderState {
  orders: Order[];
}
