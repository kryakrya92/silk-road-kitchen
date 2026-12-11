import { useRouter } from 'expo-router';
import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { LargeButton } from '@/components/LargeButton';
import { useBooking } from '@/context/BookingContext';
import { COLORS, RADII, SPACING, TOUCH_TARGETS, TYPOGRAPHY } from '@/theme/tokens';
import {
  computeKitchenStartTime,
  formatUZS,
  orderItemSubtotal,
} from '@/types/models';

export default function PreOrderScreen() {
  const router = useRouter();
  const {
    draft,
    draftItems,
    draftTotal,
    updateDishQuantity,
    confirmBooking,
  } = useBooking();

  const kitchenStartTime = computeKitchenStartTime(draft.time, draftItems);
  const hasTableSelected = draft.selectedTable !== null;

  const handleConfirm = () => {
    if (!hasTableSelected) {
      router.push('/book-table');
      return;
    }
    const created = confirmBooking();
    if (created) {
      router.replace(`/booking-confirmed/${created.id}`);
    }
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.summaryCard}>
        <Text style={styles.sectionTitle}>Booking summary</Text>
        {hasTableSelected && draft.selectedTable ? (
          <>
            <Text style={styles.summaryLine}>
              Table #{draft.selectedTable.number} • {draft.date} at {draft.time}
            </Text>
            <Text style={styles.summarySub}>
              {draft.guests} guests • {draft.customer.name || 'Guest'} (
              {draft.customer.phone || 'Phone pending'})
            </Text>
          </>
        ) : (
          <View style={styles.warningBox}>
            <Text style={styles.warningText}>
              You have not picked a table time yet. Choose your table first so we can
              reserve your slot.
            </Text>
            <LargeButton
              label="Pick Table & Time"
              variant="secondary"
              onPress={() => router.push('/book-table')}
            />
          </View>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Your pre-order dishes</Text>

        {draftItems.length === 0 ? (
          <Text style={styles.emptyText}>
            No dishes added yet. Add slow-cooked dishes like Tashkent Plov (60 min)
            so the kitchen starts before you arrive.
          </Text>
        ) : (
          <View style={styles.itemsList}>
            {draftItems.map((item) => (
              <View key={item.menuItem.id} style={styles.itemRow}>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.menuItem.name}</Text>
                  <Text style={styles.itemMeta}>
                    {formatUZS(item.menuItem.price)} each • Prep {item.menuItem.prepTime}{' '}
                    min
                  </Text>
                  <Text style={styles.itemSubtotal}>
                    {formatUZS(orderItemSubtotal(item))}
                  </Text>
                </View>

                <View style={styles.stepper}>
                  <Pressable
                    onPress={() =>
                      updateDishQuantity(item.menuItem.id, item.quantity - 1)
                    }
                    accessibilityRole="button"
                    accessibilityLabel={`Decrease ${item.menuItem.name}`}
                    style={styles.stepperBtn}
                  >
                    <Text style={styles.stepperSymbol}>-</Text>
                  </Pressable>
                  <Text style={styles.qtyText}>{item.quantity}</Text>
                  <Pressable
                    onPress={() =>
                      updateDishQuantity(item.menuItem.id, item.quantity + 1)
                    }
                    accessibilityRole="button"
                    accessibilityLabel={`Increase ${item.menuItem.name}`}
                    style={styles.stepperBtn}
                  >
                    <Text style={styles.stepperSymbol}>+</Text>
                  </Pressable>
                </View>
              </View>
            ))}
          </View>
        )}

        <LargeButton
          label="+ Add dishes from Menu"
          variant="outline"
          onPress={() => router.push('/(tabs)/menu')}
        />
      </View>

      <View style={styles.totalCard}>
        {draftItems.length > 0 && (
          <View style={styles.kitchenBanner}>
            <Text style={styles.kitchenTitle}>
              Kitchen starts cooking at {kitchenStartTime}
            </Text>
            <Text style={styles.kitchenNote}>
              Head chef Malika requests pre-orders at least 2 hours before arrival so
              each dish is served hot on time.
            </Text>
          </View>
        )}

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatUZS(draftTotal)}</Text>
        </View>

        <LargeButton
          label={
            hasTableSelected
              ? 'Confirm Booking & Pre-order'
              : 'Choose Table to Continue'
          }
          variant="primary"
          onPress={handleConfirm}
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
  summaryCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.xs,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.sectionTitle,
    fontWeight: '800',
    color: COLORS.text,
  },
  summaryLine: {
    fontSize: TYPOGRAPHY.bodyLarge,
    fontWeight: '700',
    color: COLORS.primary,
  },
  summarySub: {
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },
  warningBox: {
    backgroundColor: COLORS.accentSoft,
    borderRadius: RADII.md,
    padding: SPACING.md,
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  warningText: {
    fontSize: TYPOGRAPHY.body,
    color: COLORS.text,
  },
  emptyText: {
    fontSize: TYPOGRAPHY.body,
    lineHeight: 24,
    color: COLORS.textSecondary,
  },
  itemsList: {
    gap: SPACING.md,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  itemInfo: {
    flex: 1,
    gap: 2,
  },
  itemName: {
    fontSize: TYPOGRAPHY.bodyLarge,
    fontWeight: '800',
    color: COLORS.text,
  },
  itemMeta: {
    fontSize: TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },
  itemSubtotal: {
    fontSize: TYPOGRAPHY.body,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 2,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  stepperBtn: {
    width: TOUCH_TARGETS.stepperSize,
    height: TOUCH_TARGETS.stepperSize,
    borderRadius: RADII.md,
    backgroundColor: COLORS.surfaceMuted,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperSymbol: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
  },
  qtyText: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    minWidth: 24,
    textAlign: 'center',
  },
  totalCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
  },
  kitchenBanner: {
    backgroundColor: COLORS.successSoft,
    borderRadius: RADII.md,
    padding: SPACING.md,
    gap: 4,
  },
  kitchenTitle: {
    fontSize: TYPOGRAPHY.bodyLarge,
    fontWeight: '800',
    color: COLORS.success,
  },
  kitchenNote: {
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 20,
    color: COLORS.text,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: TYPOGRAPHY.sectionTitle,
    fontWeight: '800',
    color: COLORS.text,
  },
  totalValue: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.primary,
  },
});
