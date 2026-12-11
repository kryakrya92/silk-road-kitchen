import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { LargeButton } from '@/components/LargeButton';
import { useBooking } from '@/context/BookingContext';
import { COLORS, RADII, SPACING, TYPOGRAPHY } from '@/theme/tokens';
import {
  computeKitchenStartTime,
  formatUZS,
  preOrderTotal,
} from '@/types/models';

export default function MyBookingsScreen() {
  const router = useRouter();
  const { bookings, cancelBooking } = useBooking();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <LargeButton
        label="+ Book a new table"
        variant="primary"
        onPress={() => router.push('/book-table')}
      />

      {bookings.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>No bookings yet</Text>
          <Text style={styles.emptyBody}>
            Reserve a table and pre-order dishes like Tashkent Plov so your food
            is ready right when you sit down.
          </Text>
        </View>
      ) : (
        bookings.map((booking) => {
          const items = booking.preOrder?.items ?? [];
          const total = preOrderTotal(items);
          const isCancelled = booking.status === 'cancelled';
          const kitchenStartTime = computeKitchenStartTime(booking.time, items);

          return (
            <View key={booking.id} style={styles.card}>
              <View style={styles.headerRow}>
                <Text style={styles.confNumber}>{booking.confirmationNumber}</Text>
                <View
                  style={[
                    styles.statusBadge,
                    isCancelled ? styles.statusCancelled : styles.statusConfirmed,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      isCancelled
                        ? styles.statusTextCancelled
                        : styles.statusTextConfirmed,
                    ]}
                  >
                    {booking.status.toUpperCase()}
                  </Text>
                </View>
              </View>

              <Text style={styles.slotText}>
                {booking.date} at {booking.time}
              </Text>
              <Text style={styles.metaText}>
                Table #{booking.table.number} • {booking.guests} guests •{' '}
                {booking.customer.name}
              </Text>

              {items.length > 0 ? (
                <View style={styles.preOrderBox}>
                  <Text style={styles.preOrderHeading}>
                    Pre-order ({formatUZS(total)})
                  </Text>
                  {items.map((item) => (
                    <Text key={item.menuItem.id} style={styles.dishLine}>
                      • {item.quantity}x {item.menuItem.name}
                    </Text>
                  ))}
                  {!isCancelled && (
                    <Text style={styles.kitchenLine}>
                      Kitchen starts cooking at {kitchenStartTime}
                    </Text>
                  )}
                </View>
              ) : (
                <Text style={styles.noPreOrder}>Table reservation only</Text>
              )}

              {!isCancelled && (
                <LargeButton
                  label="Cancel booking"
                  variant="danger"
                  onPress={() => cancelBooking(booking.id)}
                />
              )}
            </View>
          );
        })
      )}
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
  emptyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.sm,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: TYPOGRAPHY.sectionTitle,
    fontWeight: '800',
    color: COLORS.text,
  },
  emptyBody: {
    fontSize: TYPOGRAPHY.body,
    lineHeight: 24,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  confNumber: {
    fontSize: TYPOGRAPHY.cardTitle,
    fontWeight: '800',
    color: COLORS.primary,
  },
  statusBadge: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    borderRadius: RADII.pill,
  },
  statusConfirmed: {
    backgroundColor: COLORS.successSoft,
  },
  statusCancelled: {
    backgroundColor: COLORS.dangerSoft,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '800',
  },
  statusTextConfirmed: {
    color: COLORS.success,
  },
  statusTextCancelled: {
    color: COLORS.danger,
  },
  slotText: {
    fontSize: TYPOGRAPHY.bodyLarge,
    fontWeight: '700',
    color: COLORS.text,
  },
  metaText: {
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },
  preOrderBox: {
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADII.md,
    padding: SPACING.md,
    gap: 4,
    marginVertical: SPACING.xs,
  },
  preOrderHeading: {
    fontSize: TYPOGRAPHY.body,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 2,
  },
  dishLine: {
    fontSize: TYPOGRAPHY.body,
    color: COLORS.text,
  },
  kitchenLine: {
    fontSize: TYPOGRAPHY.caption,
    fontWeight: '700',
    color: COLORS.success,
    marginTop: 4,
  },
  noPreOrder: {
    fontSize: TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    fontStyle: 'italic',
  },
});
