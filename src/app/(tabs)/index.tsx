import { useRouter } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

import { LargeButton } from '@/components/LargeButton';
import { COLORS, RADII, SPACING, TYPOGRAPHY } from '@/theme/tokens';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.heroCard}>
        <Image
          source={require('../../../assets/images/hero-restaurant.jpg')}
          style={styles.heroImage}
          resizeMode="cover"
          accessibilityLabel="Silk Road Kitchen dining table with Tashkent plov"
        />
        <View style={styles.heroOverlayBadge}>
          <Text style={styles.heroOverlayText}>Tashkent Family Restaurant</Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.title}>Silk Road Kitchen</Text>
        <Text style={styles.hours}>Open daily 11:00–23:00</Text>
        <Text style={styles.subtitle}>
          Reserve your table and pre-order slow-cooked dishes like Tashkent plov
          at least 2 hours ahead so your meal is hot when you arrive.
        </Text>
      </View>

      <View style={styles.actions}>
        <LargeButton
          label="Book a table"
          variant="primary"
          onPress={() => router.push('/(tabs)/bookings')}
        />
        <LargeButton
          label="View menu"
          variant="outline"
          onPress={() => router.push('/(tabs)/menu')}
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
  heroCard: {
    borderRadius: RADII.lg,
    overflow: 'hidden',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  heroImage: {
    width: '100%',
    height: 240,
  },
  heroOverlayBadge: {
    backgroundColor: COLORS.accentSoft,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  heroOverlayText: {
    fontSize: TYPOGRAPHY.caption,
    fontWeight: '700',
    color: COLORS.primary,
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  title: {
    fontSize: TYPOGRAPHY.screenTitle,
    fontWeight: '800',
    color: COLORS.text,
  },
  hours: {
    fontSize: TYPOGRAPHY.bodyLarge,
    fontWeight: '700',
    color: COLORS.success,
  },
  subtitle: {
    fontSize: TYPOGRAPHY.body,
    lineHeight: 24,
    color: COLORS.textSecondary,
  },
  actions: {
    gap: SPACING.md,
  },
});
