# Requirements — Phase 1: Home Screen

## Context
Phase 1 establishes the clean Expo Router shell, Silk Road Kitchen visual theme, bottom tab navigation (`Home`, `Menu`, `Bookings`), and the Home screen shown in Figure 1 of Homework 13.

## Functional Requirements
- Example Expo template screens and components are removed via `npm run reset-project`.
- Bottom tab bar is always visible on main screens with 3 tabs: `Home`, `Menu`, `Bookings`.
- Home screen displays:
  1. Restaurant name: `Silk Road Kitchen`
  2. Restaurant hero image
  3. Opening hours: `Open daily 11:00–23:00`
  4. `Book a table` button
  5. `View menu` button
- Tapping `View menu` navigates to the `Menu` tab.
- Tapping `Book a table` navigates to the booking flow (stub route or placeholder until Phase 3).

## Design & Accessibility Decisions
- Buttons must have a minimum height of `56px` and `18pt` bold labels so older guests (Aziza's parents) can read and tap them effortlessly.
- High-contrast warm palette defined in `src/theme/tokens.ts`.
