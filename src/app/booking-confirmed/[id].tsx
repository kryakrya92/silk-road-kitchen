import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { LargeButton } from '@/components/LargeButton';
import { useBooking } from '@/context/BookingContext';
import { COLORS, RADII, SPACING, TYPOGRAPHY } from '@/theme/tokens';
import {
  computeKitchenStartTime,
  formatUZS,
  orderItemSubtotal,
  preOrderTotal,
} from '@/types/models';

export default function BookingConfirmedScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { bookings } = useBooking();

  const booking = bookings.find((b) => b.id === id);

  if (!booking) {
    return (
      <View style={styles.missing}>
        <Text style={styles.title}>Booking not found</Text>
        <LargeButton
          label="View My Bookings"
          onPress={() => router.replace('/(tabs)/bookings')}
        />
      </View>
    );
  }

  const items = booking.preOrder?.items ?? [];
  const total = preOrderTotal(items);
  const kitchenStartTime = computeKitchenStartTime(booking.time, items);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.badgeCard}>
        <View style={styles.checkCircle}>
          <Text style={styles.checkMark}>✓</Text>
        </View>
        <Text style={styles.title}>Booking Confirmed!</Text>
        <Text style={styles.confCode}>Confirmation #{booking.confirmationNumber}</Text>
        <View style={styles.statusPill}>
          <Text style={styles.statusText}>Status: {booking.status.toUpperCase()}</Text>
        </View>
      </View>

      <View style={styles.detailsCard}>
        <Text style={styles.sectionTitle}>Reservation details</Text>
        <Text style={styles.detailLine}>
          {booking.date} at {booking.time}
        </Text>
        <Text style={styles.detailSub}>
          Table #{booking.table.number} ({booking.table.seats} seats) • {booking.guests}{' '}
          guests
        </Text>
        <Text style={styles.detailSub}>
          Guest: {booking.customer.name} ({booking.customer.phone})
        </Text>
      </View>

      <View style={styles.detailsCard}>
        <Text style={styles.sectionTitle}>Kitchen & Pre-order</Text>
        {items.length === 0 ? (
          <Text style={styles.detailSub}>
            Table only — no dishes pre-ordered yet.
          </Text>
        ) : (
          <>
            {items.map((item) => (
              <View key={item.menuItem.id} style={styles.dishRow}>
                <Text style={styles.dishText}>
                  {item.quantity}x {item.menuItem.name}
                </Text>
                <Text style={styles.dishPrice}>
                  {formatUZS(orderItemSubtotal(item))}
                </Text>
              </View>
            ))}
            <View style={styles.divider} />
            <View style={styles.dishRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{formatUZS(total)}</Text>
            </View>
            <Text style={styles.kitchenText}>
              Sent to kitchen • Cooking starts at {kitchenStartTime}
            </Text>
          </>
        )}
      </View>

      <View style={styles.actions}>
        <LargeButton
          label="View My Bookings"
          variant="primary"
          onPress={() => router.replace('/(tabs)/bookings')}
        />
        <LargeButton
          label="Back to Home"
          variant="outline"
          onPress={() => router.replace('/(tabs)')}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
    gap: SPACING.md,
  },
  badgeCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  checkCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: {
    fontSize: 38,
    fontWeight: '800',
    color: COLORS.white,
  },
  title: {
    fontSize: TYPOGRAPHY.screenTitle,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
  },
  confCode: {
    fontSize: TYPOGRAPHY.sectionTitle,
    fontWeight: '800',
    color: COLORS.primary,
  },
  statusPill: {
    backgroundColor: COLORS.successSoft,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADII.pill,
  },
  statusText: {
    fontSize: TYPOGRAPHY.caption,
    fontWeight: '800',
    color: COLORS.success,
  },
  detailsCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.xs,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.cardTitle,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  detailLine: {
    fontSize: TYPOGRAPHY.bodyLarge,
    fontWeight: '700',
    color: COLORS.text,
  },
  detailSub: {
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },
  dishRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  dishText: {
    fontSize: TYPOGRAPHY.body,
    fontWeight: '600',
    color: COLORS.text,
  },
  dishPrice: {
    fontSize: TYPOGRAPHY.body,
    fontWeight: '700',
    color: COLORS.text,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm,
  },
  totalLabel: {
    fontSize: TYPOGRAPHY.bodyLarge,
    fontWeight: '800',
    color: COLORS.text,
  },
  totalValue: {
    fontSize: TYPOGRAPHY.cardTitle,
    fontWeight: '800',
    color: COLORS.primary,
  },
  kitchenText: {
    fontSize: TYPOGRAPHY.caption,
    fontWeight: '700',
    color: COLORS.success,
    marginTop: SPACING.xs,
  },
  actions: {
    gap: SPACING.md,
  },
  missing: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
    gap: SPACING.md,
  },
});
