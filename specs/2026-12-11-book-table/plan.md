# Plan — Phase 3: Book a Table

## Task Group 1: BookingService
1. Create `src/services/bookingService.ts` implementing the UML Sequence Diagram methods:
   - `isTableFree(table, date, time, existingBookings): boolean`
   - `findFreeTable(date, time, guests, existingBookings): Table | null`
   - `suggestAlternativeTimes(date, time, guests, existingBookings): string[]`

## Task Group 2: Book a Table Screen
1. Create `src/app/book-table.tsx` matching `docs/wireframes/`:
   - Customer Name and Phone inputs with large readable labels
   - Date selector chips (`Fri, Dec 18`, `Sat, Dec 19`, `Sun, Dec 20`, `Mon, Dec 21`)
   - Time selector chips (`12:00` through `21:00`)
   - Guest count stepper (`1` to `8`, default `4`)
   - Large `Check availability` button (`>= 56px`, `18pt`)
   - Result box:
     - If a table is free: shows Table number & seats, and `Continue to Pre-order` button
     - If no table is free (e.g. `Fri, Dec 18` at `18:00` for `4` guests): displays unavailable notice and one-tap alternative time chips
2. Update `src/app/(tabs)/index.tsx` so `Book a table` opens `/book-table`.
3. Run `npx tsc --noEmit`.
