import { AVAILABLE_TIMES, RESTAURANT_TABLES } from '@/data/tables';
import { Booking, Table } from '@/types/models';

export function isTableFree(
  table: Table,
  date: string,
  time: string,
  existingBookings: Booking[]
): boolean {
  return !existingBookings.some(
    (booking) =>
      booking.status !== 'cancelled' &&
      booking.table.id === table.id &&
      booking.date === date &&
      booking.time === time
  );
}

export function findFreeTable(
  date: string,
  time: string,
  guests: number,
  existingBookings: Booking[]
): Table | null {
  const suitableTables = RESTAURANT_TABLES.filter((table) => table.seats >= guests).sort(
    (a, b) => a.seats - b.seats
  );

  for (const table of suitableTables) {
    if (isTableFree(table, date, time, existingBookings)) {
      return table;
    }
  }
  return null;
}

export function suggestAlternativeTimes(
  date: string,
  requestedTime: string,
  guests: number,
  existingBookings: Booking[]
): string[] {
  return AVAILABLE_TIMES.filter((candidateTime) => {
    if (candidateTime === requestedTime) return false;
    return findFreeTable(date, candidateTime, guests, existingBookings) !== null;
  });
}
