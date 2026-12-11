# Requirements — Phase 3: Book a Table

## Context
Phase 3 implements the `BookingService` availability logic from the UML Sequence Diagram and the `Book a table` wireframe.

## Functional Requirements
- Guests can enter their name and phone number, pick a date, pick a time, and select the number of guests.
- Checking availability queries `BookingService.findFreeTable(date, time, guests, bookings)` which checks `isTableFree(table, date, time)` against non-cancelled bookings.
- When a table is free, the screen confirms availability and offers a large `Continue to Pre-order` button.
- When no table is free at the chosen slot, the screen suggests alternative available times on the same date.
- Tapping `Book a table` on the Home screen navigates directly to `/book-table`.
