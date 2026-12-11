import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { BookingProvider } from '@/context/BookingContext';
import { COLORS } from '@/theme/tokens';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <BookingProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: COLORS.background },
            headerTintColor: COLORS.text,
            headerTitleStyle: { fontWeight: '700', fontSize: 20 },
            contentStyle: { backgroundColor: COLORS.background },
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="dish/[id]"
            options={{ title: 'Dish Details', headerBackTitle: 'Menu' }}
          />
          <Stack.Screen
            name="book-table"
            options={{ title: 'Book a Table', headerBackTitle: 'Back' }}
          />
          <Stack.Screen
            name="pre-order"
            options={{ title: 'Pre-order', headerBackTitle: 'Back' }}
          />
          <Stack.Screen
            name="booking-confirmed/[id]"
            options={{ title: 'Booking Confirmed', headerBackVisible: false }}
          />
        </Stack>
      </BookingProvider>
    </SafeAreaProvider>
  );
}
