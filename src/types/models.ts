import { ImageSourcePropType } from 'react-native';

export type MenuCategory = 'Mains' | 'Salads' | 'Drinks' | 'Desserts';

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export interface Customer {
  name: string;
  phone: string;
}

export interface Table {
  id: string;
  number: number;
  seats: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number; // in UZS
  prepTime: number; // in minutes
  description: string;
  image: ImageSourcePropType;
}

export interface OrderItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface PreOrder {
  createdAt: string;
  items: OrderItem[];
}

export interface Booking {
  id: string;
  confirmationNumber: string;
  customer: Customer;
  table: Table;
  date: string; // YYYY-MM-DD or display label
  time: string; // HH:mm
  guests: number;
  status: BookingStatus;
  preOrder?: PreOrder;
}

export function formatUZS(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')} UZS`;
}

export function orderItemSubtotal(item: OrderItem): number {
  return item.menuItem.price * item.quantity;
}

export function preOrderTotal(items: OrderItem[]): number {
  return items.reduce((sum, item) => sum + orderItemSubtotal(item), 0);
}

/**
 * Computes when the kitchen must start cooking before the booking time,
 * based on the slowest dish in the pre-order (e.g., 60 min for plov).
 */
export function computeKitchenStartTime(bookingTime: string, items: OrderItem[]): string {
  if (items.length === 0) {
    return bookingTime;
  }
  const [hoursStr, minutesStr] = bookingTime.split(':');
  const hours = Number(hoursStr);
  const minutes = Number(minutesStr);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return bookingTime;
  }
  const maxPrepMinutes = Math.max(...items.map((item) => item.menuItem.prepTime));
  const totalMinutes = hours * 60 + minutes - maxPrepMinutes;
  const wrappedMinutes = ((totalMinutes % (24 * 60)) + 24 * 60) % (24 * 60);
  const startH = Math.floor(wrappedMinutes / 60)
    .toString()
    .padStart(2, '0');
  const startM = (wrappedMinutes % 60).toString().padStart(2, '0');
  return `${startH}:${startM}`;
}
