# Plan — Phase 4: Pre-order & Booking Confirmation

## Task Group 1: Pre-order Screen
1. Create `src/app/pre-order.tsx` matching `docs/wireframes/`:
   - Displays current booking summary (Table #, Date, Time, Guests) or prompts to select a table if none is chosen yet
   - Displays each selected dish with `-` / `+` quantity steppers and line subtotal in UZS
   - Shows `+ Add dishes from Menu` button linking to `/(tabs)/menu`
   - Computes and displays total in UZS (`preOrderTotal`) and kitchen start time (`computeKitchenStartTime`), highlighting head chef Malika's 2-hour advance pre-order rule
   - Large `Confirm Booking & Pre-order` button (`>= 56px`, `18pt`) that persists the confirmed booking and routes to `/booking-confirmed/[id]`

## Task Group 2: Booking Confirmed Screen
1. Create `src/app/booking-confirmed/[id].tsx` matching `docs/wireframes/`:
   - Success badge, confirmation number (`SRK-XXXX`), and `Confirmed` status
   - Table, date, time, guest count, and customer contact summary
   - Pre-order dish quantities, kitchen start time, and total in UZS
   - `View My Bookings` and `Back to Home` large buttons
2. Run `npx tsc --noEmit`.
