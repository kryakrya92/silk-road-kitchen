import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { LargeButton } from '@/components/LargeButton';
import { useBooking } from '@/context/BookingContext';
import { MENU_ITEMS } from '@/data/menu';
import { COLORS, RADII, SPACING, TOUCH_TARGETS, TYPOGRAPHY } from '@/theme/tokens';
import { formatUZS } from '@/types/models';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addDishToPreOrder, draftItems } = useBooking();
  const [quantity, setQuantity] = useState(1);

  const dish = MENU_ITEMS.find((item) => item.id === id);

  if (!dish) {
    return (
      <View style={styles.missingContainer}>
        <Text style={styles.missingTitle}>Dish not found</Text>
        <LargeButton label="Back to Menu" onPress={() => router.back()} />
      </View>
    );
  }

  const existingQty =
    draftItems.find((item) => item.menuItem.id === dish.id)?.quantity ?? 0;

  const handleAdd = () => {
    addDishToPreOrder(dish, quantity);
    router.back();
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Image
        source={dish.image}
        style={styles.image}
        resizeMode="cover"
        accessibilityLabel={dish.name}
      />

      <View style={styles.card}>
        <View style={styles.badgeRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{dish.category}</Text>
          </View>
          <View style={styles.prepBadge}>
            <Text style={styles.prepBadgeText}>Prep time: {dish.prepTime} min</Text>
          </View>
        </View>

        <Text style={styles.title}>{dish.name}</Text>
        <Text style={styles.price}>{formatUZS(dish.price)}</Text>
        <Text style={styles.description}>{dish.description}</Text>

        {existingQty > 0 && (
          <View style={styles.inCartNotice}>
            <Text style={styles.inCartText}>
              Already in your pre-order: {existingQty}
            </Text>
          </View>
        )}

        <View style={styles.quantityRow}>
          <Text style={styles.quantityLabel}>Quantity</Text>
          <View style={styles.stepper}>
            <Pressable
              onPress={() => setQuantity((q) => Math.max(1, q - 1))}
              accessibilityRole="button"
              accessibilityLabel="Decrease quantity"
              style={styles.stepperButton}
            >
              <Text style={styles.stepperSymbol}>-</Text>
            </Pressable>
            <Text style={styles.quantityValue}>{quantity}</Text>
            <Pressable
              onPress={() => setQuantity((q) => q + 1)}
              accessibilityRole="button"
              accessibilityLabel="Increase quantity"
              style={styles.stepperButton}
            >
              <Text style={styles.stepperSymbol}>+</Text>
            </Pressable>
          </View>
        </View>

        <LargeButton
          label={`Add to pre-order • ${formatUZS(dish.price * quantity)}`}
          onPress={handleAdd}
          variant="primary"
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
  image: {
    width: '100%',
    height: 260,
    borderRadius: RADII.lg,
    backgroundColor: COLORS.surfaceMuted,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  badge: {
    backgroundColor: COLORS.accentSoft,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADII.pill,
  },
  badgeText: {
    fontSize: TYPOGRAPHY.caption,
    fontWeight: '700',
    color: COLORS.primary,
  },
  prepBadge: {
    backgroundColor: COLORS.surfaceMuted,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADII.pill,
  },
  prepBadgeText: {
    fontSize: TYPOGRAPHY.caption,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  title: {
    fontSize: TYPOGRAPHY.screenTitle,
    fontWeight: '800',
    color: COLORS.text,
  },
  price: {
    fontSize: TYPOGRAPHY.sectionTitle,
    fontWeight: '800',
    color: COLORS.primary,
  },
  description: {
    fontSize: TYPOGRAPHY.body,
    lineHeight: 25,
    color: COLORS.textSecondary,
  },
  inCartNotice: {
    backgroundColor: COLORS.successSoft,
    padding: SPACING.sm,
    borderRadius: RADII.sm,
  },
  inCartText: {
    fontSize: TYPOGRAPHY.caption,
    fontWeight: '700',
    color: COLORS.success,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  quantityLabel: {
    fontSize: TYPOGRAPHY.bodyLarge,
    fontWeight: '700',
    color: COLORS.text,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  stepperButton: {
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
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
  },
  quantityValue: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
    minWidth: 28,
    textAlign: 'center',
  },
  missingContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  missingTitle: {
    fontSize: TYPOGRAPHY.sectionTitle,
    fontWeight: '700',
    color: COLORS.text,
  },
});
