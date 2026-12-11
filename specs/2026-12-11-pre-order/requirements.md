# Requirements — Phase 4: Pre-order & Booking Confirmation

## Context
Phase 4 completes the core guest user flow: reviewing chosen dishes and quantities, seeing the total in UZS and kitchen start time, confirming the booking, and receiving a clear confirmation receipt.

## Functional Requirements
- Guests can adjust quantities or remove dishes directly on the Pre-order screen.
- Guests can tap `+ Add dishes from Menu` to add more dishes (e.g., 1 Tashkent Plov and 2 Achichuk Salads).
- Pre-order computes and displays the total in UZS and the time when the kitchen must start cooking (`computeKitchenStartTime`).
- Confirming requires a selected table slot (if missing, guides the user to `/book-table`).
- Confirming generates a `SRK-XXXX` confirmation number, sets status to `confirmed`, saves the booking, and opens `/booking-confirmed/[id]`.
