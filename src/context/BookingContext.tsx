import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

import { INITIAL_SEED_BOOKINGS, RESTAURANT_TABLES } from '@/data/tables';
import {
  Booking,
  Customer,
  MenuItem,
  OrderItem,
  Table,
  preOrderTotal,
} from '@/types/models';

const STORAGE_KEY = 'silk_road_kitchen_user_bookings_v1';

export interface BookingDraft {
  customer: Customer;
  date: string;
  time: string;
  guests: number;
  selectedTable: Table | null;
}

interface BookingContextValue {
  bookings: Booking[];
  allBookings: Booking[];
  draft: BookingDraft;
  draftItems: OrderItem[];
  isLoaded: boolean;
  setDraftDetails: (updates: Partial<BookingDraft>) => void;
  addDishToPreOrder: (menuItem: MenuItem, quantity: number) => void;
  updateDishQuantity: (menuItemId: string, quantity: number) => void;
  clearDraft: () => void;
  confirmBooking: () => Booking | null;
  cancelBooking: (bookingId: string) => void;
  draftTotal: number;
  draftItemCount: number;
}

const DEFAULT_DRAFT: BookingDraft = {
  customer: { name: '', phone: '' },
  date: 'Fri, Dec 18',
  time: '19:00',
  guests: 4,
  selectedTable: null,
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [userBookings, setUserBookings] = useState<Booking[]>([]);
  const [draft, setDraft] = useState<BookingDraft>(DEFAULT_DRAFT);
  const [draftItems, setDraftItems] = useState<OrderItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!active) return;
        if (raw) {
          const parsed = JSON.parse(raw) as Booking[];
          if (Array.isArray(parsed)) {
            setUserBookings(parsed);
          }
        }
      })
      .catch(() => {
        // Ignore storage read errors in memory-only environments
      })
      .finally(() => {
        if (active) setIsLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const persistBookings = (next: Booking[]) => {
    setUserBookings(next);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {
      // Ignore storage write errors in memory-only environments
    });
  };

  const setDraftDetails = (updates: Partial<BookingDraft>) => {
    setDraft((prev) => ({ ...prev, ...updates }));
  };

  const addDishToPreOrder = (menuItem: MenuItem, quantity: number) => {
    if (quantity <= 0) return;
    setDraftItems((prev) => {
      const existing = prev.find((item) => item.menuItem.id === menuItem.id);
      if (existing) {
        return prev.map((item) =>
          item.menuItem.id === menuItem.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { menuItem, quantity }];
    });
  };

  const updateDishQuantity = (menuItemId: string, quantity: number) => {
    setDraftItems((prev) => {
      if (quantity <= 0) {
        return prev.filter((item) => item.menuItem.id !== menuItemId);
      }
      return prev.map((item) =>
        item.menuItem.id === menuItemId ? { ...item, quantity } : item
      );
    });
  };

  const clearDraft = () => {
    setDraft(DEFAULT_DRAFT);
    setDraftItems([]);
  };

  const confirmBooking = (): Booking | null => {
    const table =
      draft.selectedTable ??
      RESTAURANT_TABLES.find((t) => t.seats >= draft.guests) ??
      RESTAURANT_TABLES[0];
    if (!table) return null;

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newBooking: Booking = {
      id: `bk-${Date.now()}`,
      confirmationNumber: `SRK-${randomNum}`,
      customer: {
        name: draft.customer.name.trim() || 'Guest',
        phone: draft.customer.phone.trim() || '+998 90 000 00 00',
      },
      table,
      date: draft.date,
      time: draft.time,
      guests: draft.guests,
      status: 'confirmed',
      preOrder:
        draftItems.length > 0
          ? {
              createdAt: new Date().toISOString(),
              items: draftItems,
            }
          : undefined,
    };

    persistBookings([newBooking, ...userBookings]);
    setDraft(DEFAULT_DRAFT);
    setDraftItems([]);
    return newBooking;
  };

  const cancelBooking = (bookingId: string) => {
    const updated = userBookings.map((b) =>
      b.id === bookingId ? { ...b, status: 'cancelled' as const } : b
    );
    persistBookings(updated);
  };

  const draftTotal = preOrderTotal(draftItems);
  const draftItemCount = draftItems.reduce((sum, item) => sum + item.quantity, 0);
  const allBookings = [...userBookings, ...INITIAL_SEED_BOOKINGS];

  return (
    <BookingContext.Provider
      value={{
        bookings: userBookings,
        allBookings,
        draft,
        draftItems,
        isLoaded,
        setDraftDetails,
        addDishToPreOrder,
        updateDishQuantity,
        clearDraft,
        confirmBooking,
        cancelBooking,
        draftTotal,
        draftItemCount,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return ctx;
}
