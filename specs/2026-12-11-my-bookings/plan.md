# Plan — Phase 5: My Bookings & Persistence

## Task Group 1: User Bookings Persistence
1. Update `src/context/BookingContext.tsx` so user-created bookings persist in `AsyncStorage` separately from background restaurant occupancy (`allBookings` = user bookings + `INITIAL_SEED_BOOKINGS` for table availability checks).
2. Update `src/app/book-table.tsx` to check availability against `allBookings`.

## Task Group 2: My Bookings Screen
1. Replace `src/app/(tabs)/bookings.tsx` with the full `My Bookings` screen matching `docs/wireframes/`:
   - Top `+ Book a new table` large button
   - List of guest's bookings showing confirmation number (`SRK-XXXX`), status badge (`Confirmed` / `Cancelled`), date, time, table number, guest count, pre-order items, kitchen start time, and total in UZS
   - `Cancel booking` button on confirmed bookings that updates status to `cancelled` (freeing the table slot) and persists to `AsyncStorage`
   - Friendly empty state when no bookings exist yet
2. Run `npx tsc --noEmit` and verify the app renders cleanly via Expo web check.
