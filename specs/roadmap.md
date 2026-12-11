# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own.

## Phase 1 — Home screen
- [x] Remove the example code of the Expo template (`npm run reset-project`)
- [x] Shared theme tokens (`src/theme/tokens.ts`), local food/restaurant images, and 3-tab navigation (`Home`, `Menu`, `Bookings`)
- [x] Home screen matching `docs/wireframes/`: restaurant name (`Silk Road Kitchen`), photo, opening hours (`Open daily 11:00–23:00`), large `Book a table` and `View menu` buttons

## Phase 2 — Menu
- [x] Data models (`src/types/models.ts`) and mock data for menu items (`src/data/menu.ts`) following `MenuItem`
- [x] Menu screen grouped/filterable by category, showing photo, name, prep time, and price in UZS
- [x] Dish details screen (`src/app/dish/[id].tsx`) with photo, description, prep time, price in UZS, quantity stepper, and `Add to pre-order` button

## Phase 3 — Book a table
- [ ] Mock tables (`src/data/tables.ts`) and `BookingService` (`src/services/bookingService.ts`) following the sequence diagram (`findFreeTable`, `isFree`, alternative time suggestions)
- [ ] Book a table screen (`src/app/book-table.tsx`) with customer name, phone, date, time, guest count stepper, availability check, and alternative time picker when full
- [ ] Persist booking draft state in `BookingContext` so the user can proceed smoothly into pre-ordering

## Phase 4 — Pre-order
- [ ] Pre-order screen (`src/app/pre-order.tsx`) showing booking summary, selected `OrderItem` rows with quantity steppers, `+ Add more dishes` link to Menu, total in UZS, computed kitchen start time (`kitchenStartTime`), and 2-hour notice validation/info
- [ ] Confirm action creates `Booking` + `PreOrder`, marks status `confirmed`, generates `SRK-XXXX`, notifies kitchen summary, and opens Booking Confirmed screen (`src/app/booking-confirmed/[id].tsx`)

## Phase 5 — My Bookings
- [ ] Persist confirmed and cancelled bookings via `AsyncStorage` in `BookingContext`
- [ ] My Bookings tab screen (`src/app/(tabs)/bookings.tsx`) listing all bookings with confirmation number, date/time, table number, guest count, status badge, pre-order items, total in UZS, and `Cancel booking` action
- [ ] Seed one realistic sample past/upcoming booking if storage is empty (optional or clear empty state with quick CTA to book) and verify end-to-end flow

Later (not planned yet): online payment, reviews, loyalty points.
