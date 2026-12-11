# Requirements — Phase 5: My Bookings & Persistence

## Context
Phase 5 completes the app by letting guests review all their bookings, inspect pre-ordered dishes and totals in UZS, cancel a booking, and keep bookings saved on the device with AsyncStorage.

## Functional Requirements
- User bookings persist locally via `@react-native-async-storage/async-storage`.
- `My Bookings` tab shows only the user's own bookings (while availability checks still account for other guests' reservations).
- Each booking card shows confirmation number, date, time, table number, guest count, status (`confirmed` or `cancelled`), pre-order items + UZS total, and a `Cancel booking` button when `confirmed`.
- Cancelling a booking changes its status to `cancelled` and updates storage immediately.
