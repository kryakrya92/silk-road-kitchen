import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { LargeButton } from '@/components/LargeButton';
import { useBooking } from '@/context/BookingContext';
import { AVAILABLE_DATES, AVAILABLE_TIMES } from '@/data/tables';
import { findFreeTable, suggestAlternativeTimes } from '@/services/bookingService';
import { COLORS, RADII, SPACING, TOUCH_TARGETS, TYPOGRAPHY } from '@/theme/tokens';
import { Table } from '@/types/models';

export default function BookTableScreen() {
  const router = useRouter();
  const { allBookings, draft, setDraftDetails } = useBooking();

  const [name, setName] = useState(draft.customer.name);
  const [phone, setPhone] = useState(draft.customer.phone);
  const [date, setDate] = useState(draft.date);
  const [time, setTime] = useState(draft.time);
  const [guests, setGuests] = useState(draft.guests);

  const [checked, setChecked] = useState(false);
  const [foundTable, setFoundTable] = useState<Table | null>(null);
  const [alternatives, setAlternatives] = useState<string[]>([]);
  const [validationError, setValidationError] = useState('');

  const runCheck = (targetDate: string, targetTime: string, targetGuests: number) => {
    const table = findFreeTable(targetDate, targetTime, targetGuests, allBookings);
    setChecked(true);
    setFoundTable(table);
    if (table) {
      setAlternatives([]);
      setDraftDetails({
        customer: { name: name.trim(), phone: phone.trim() },
        date: targetDate,
        time: targetTime,
        guests: targetGuests,
        selectedTable: table,
      });
    } else {
      setAlternatives(
        suggestAlternativeTimes(targetDate, targetTime, targetGuests, allBookings)
      );
      setDraftDetails({ selectedTable: null });
    }
  };

  const handleCheckAvailability = () => {
    if (!name.trim() || !phone.trim()) {
      setValidationError('Please enter your name and phone number first.');
      return;
    }
    setValidationError('');
    runCheck(date, time, guests);
  };

  const handleSelectAlternative = (altTime: string) => {
    setTime(altTime);
    setValidationError('');
    runCheck(date, altTime, guests);
  };

  const handleContinue = () => {
    if (!foundTable) return;
    setDraftDetails({
      customer: { name: name.trim(), phone: phone.trim() },
      date,
      time,
      guests,
      selectedTable: foundTable,
    });
    router.push('/pre-order');
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Your details</Text>

        <Text style={styles.label}>Full name</Text>
        <TextInput
          value={name}
          onChangeText={(val) => {
            setName(val);
            if (validationError) setValidationError('');
          }}
          placeholder="e.g. Azamat Karimov"
          placeholderTextColor={COLORS.textSecondary}
          style={styles.input}
        />

        <Text style={styles.label}>Phone number</Text>
        <TextInput
          value={phone}
          onChangeText={(val) => {
            setPhone(val);
            if (validationError) setValidationError('');
          }}
          placeholder="+998 90 123 45 67"
          placeholderTextColor={COLORS.textSecondary}
          keyboardType="phone-pad"
          style={styles.input}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Choose date & time</Text>

        <Text style={styles.label}>Date</Text>
        <View style={styles.chipGrid}>
          {AVAILABLE_DATES.map((d) => {
            const active = d === date;
            return (
              <Pressable
                key={d}
                onPress={() => {
                  setDate(d);
                  setChecked(false);
                }}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {d}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.label}>Time (tip: Fri 18:00 is fully booked)</Text>
        <View style={styles.chipGrid}>
          {AVAILABLE_TIMES.map((t) => {
            const active = t === time;
            return (
              <Pressable
                key={t}
                onPress={() => {
                  setTime(t);
                  setChecked(false);
                }}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {t}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.guestsRow}>
          <Text style={styles.label}>Number of guests</Text>
          <View style={styles.stepper}>
            <Pressable
              onPress={() => {
                setGuests((g) => Math.max(1, g - 1));
                setChecked(false);
              }}
              accessibilityRole="button"
              accessibilityLabel="Decrease guests"
              style={styles.stepperBtn}
            >
              <Text style={styles.stepperSymbol}>-</Text>
            </Pressable>
            <Text style={styles.guestsValue}>{guests}</Text>
            <Pressable
              onPress={() => {
                setGuests((g) => Math.min(8, g + 1));
                setChecked(false);
              }}
              accessibilityRole="button"
              accessibilityLabel="Increase guests"
              style={styles.stepperBtn}
            >
              <Text style={styles.stepperSymbol}>+</Text>
            </Pressable>
          </View>
        </View>
      </View>

      {validationError ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{validationError}</Text>
        </View>
      ) : null}

      <LargeButton
        label="Check availability"
        variant="secondary"
        onPress={handleCheckAvailability}
      />

      {checked && foundTable && (
        <View style={styles.availableBox}>
          <Text style={styles.availableTitle}>
            Table #{foundTable.number} is free!
          </Text>
          <Text style={styles.availableBody}>
            {date} at {time} • {guests} guests ({foundTable.seats}-seat table)
          </Text>
          <LargeButton
            label="Continue to Pre-order"
            variant="primary"
            onPress={handleContinue}
          />
        </View>
      )}

      {checked && !foundTable && (
        <View style={styles.unavailableBox}>
          <Text style={styles.unavailableTitle}>
            No table free at {time} on {date}
          </Text>
          <Text style={styles.unavailableBody}>
            All tables for {guests} guests are already reserved then. Choose another time:
          </Text>
          <View style={styles.chipGrid}>
            {alternatives.slice(0, 4).map((altTime) => (
              <Pressable
                key={altTime}
                onPress={() => handleSelectAlternative(altTime)}
                style={styles.altChip}
              >
                <Text style={styles.altChipText}>Pick {altTime}</Text>
              </Pressable>
            ))}
          </View>
        </View>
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
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.sectionTitle,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  label: {
    fontSize: TYPOGRAPHY.body,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SPACING.xs,
  },
  input: {
    backgroundColor: COLORS.background,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    fontSize: TYPOGRAPHY.bodyLarge,
    color: COLORS.text,
    minHeight: 52,
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADII.md,
    backgroundColor: COLORS.surfaceMuted,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    minHeight: 46,
    justifyContent: 'center',
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: TYPOGRAPHY.body,
    fontWeight: '700',
    color: COLORS.text,
  },
  chipTextActive: {
    color: COLORS.white,
  },
  guestsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.md,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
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
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
  },
  guestsValue: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
    minWidth: 26,
    textAlign: 'center',
  },
  errorBox: {
    backgroundColor: COLORS.dangerSoft,
    padding: SPACING.md,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.danger,
  },
  errorText: {
    fontSize: TYPOGRAPHY.body,
    fontWeight: '700',
    color: COLORS.danger,
  },
  availableBox: {
    backgroundColor: COLORS.successSoft,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    borderWidth: 1.5,
    borderColor: COLORS.success,
    gap: SPACING.sm,
  },
  availableTitle: {
    fontSize: TYPOGRAPHY.cardTitle,
    fontWeight: '800',
    color: COLORS.success,
  },
  availableBody: {
    fontSize: TYPOGRAPHY.body,
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  unavailableBox: {
    backgroundColor: COLORS.dangerSoft,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    borderWidth: 1.5,
    borderColor: COLORS.danger,
    gap: SPACING.sm,
  },
  unavailableTitle: {
    fontSize: TYPOGRAPHY.cardTitle,
    fontWeight: '800',
    color: COLORS.danger,
  },
  unavailableBody: {
    fontSize: TYPOGRAPHY.body,
    color: COLORS.text,
  },
  altChip: {
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    minHeight: 46,
    justifyContent: 'center',
  },
  altChipText: {
    fontSize: TYPOGRAPHY.body,
    fontWeight: '800',
    color: COLORS.primary,
  },
});
