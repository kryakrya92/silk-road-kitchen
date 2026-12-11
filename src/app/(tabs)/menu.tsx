import { useRouter } from 'expo-router';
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
import { MENU_CATEGORIES, MENU_ITEMS } from '@/data/menu';
import { COLORS, RADII, SPACING, TYPOGRAPHY } from '@/theme/tokens';
import { MenuCategory, formatUZS } from '@/types/models';

export default function MenuScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const { draftItems, draftItemCount, draftTotal } = useBooking();

  const filteredItems =
    selectedCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const getQtyInDraft = (menuItemId: string) =>
    draftItems.find((item) => item.menuItem.id === menuItemId)?.quantity ?? 0;

  return (
    <View style={styles.screen}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryStrip}
        contentContainerStyle={styles.categoryContent}
      >
        {MENU_CATEGORIES.map((category) => {
          const active = category === selectedCategory;
          return (
            <Pressable
              key={category}
              onPress={() => setSelectedCategory(category)}
              accessibilityRole="button"
              style={[styles.pill, active && styles.pillActive]}
            >
              <Text style={[styles.pillText, active && styles.pillTextActive]}>
                {category}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredItems.map((dish) => {
          const qty = getQtyInDraft(dish.id);
          return (
            <Pressable
              key={dish.id}
              onPress={() => router.push(`/dish/${dish.id}`)}
              accessibilityRole="button"
              style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
            >
              <Image
                source={dish.image}
                style={styles.dishImage}
                resizeMode="cover"
                accessibilityLabel={dish.name}
              />
              <View style={styles.cardBody}>
                <View style={styles.cardTopRow}>
                  <Text style={styles.dishName}>{dish.name}</Text>
                  {qty > 0 && (
                    <View style={styles.qtyBadge}>
                      <Text style={styles.qtyBadgeText}>{qty} added</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.dishMeta}>
                  {dish.category} • Prep {dish.prepTime} min
                </Text>
                <Text style={styles.dishPrice}>{formatUZS(dish.price)}</Text>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>

      {draftItemCount > 0 && (
        <View style={styles.footerBar}>
          <LargeButton
            label={`Pre-order (${draftItemCount}) • ${formatUZS(draftTotal)}`}
            onPress={() => router.push('/pre-order')}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  categoryStrip: {
    flexGrow: 0,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  categoryContent: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
  },
  pill: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.surfaceMuted,
    borderWidth: 1,
    borderColor: COLORS.border,
    minHeight: 44,
    justifyContent: 'center',
  },
  pillActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  pillText: {
    fontSize: TYPOGRAPHY.body,
    fontWeight: '700',
    color: COLORS.text,
  },
  pillTextActive: {
    color: COLORS.white,
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
    gap: SPACING.md,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardPressed: {
    opacity: 0.88,
  },
  dishImage: {
    width: 112,
    height: 112,
    backgroundColor: COLORS.surfaceMuted,
  },
  cardBody: {
    flex: 1,
    padding: SPACING.md,
    justifyContent: 'space-between',
    gap: SPACING.xs,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: SPACING.xs,
  },
  dishName: {
    flex: 1,
    fontSize: TYPOGRAPHY.cardTitle,
    fontWeight: '800',
    color: COLORS.text,
  },
  qtyBadge: {
    backgroundColor: COLORS.successSoft,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADII.pill,
  },
  qtyBadgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.success,
  },
  dishMeta: {
    fontSize: TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  dishPrice: {
    fontSize: TYPOGRAPHY.bodyLarge,
    fontWeight: '800',
    color: COLORS.primary,
  },
  footerBar: {
    padding: SPACING.md,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
});
