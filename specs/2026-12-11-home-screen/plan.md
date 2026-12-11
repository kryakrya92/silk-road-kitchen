# Plan — Phase 1: Home Screen

## Task Group 1: Reset Template & Theme Setup
1. Run `npm run reset-project` (deleting example template files) to start with a clean `src/app/`.
2. Create `src/theme/tokens.ts` with Silk Road Kitchen palette, spacing, border radius, and accessible typography sizes (`minButtonHeight: 56`, `buttonTextSize: 18`).
3. Add a local hero image (`assets/images/hero-restaurant.png`) for the Home screen.

## Task Group 2: Tab Bar & Root Layout
1. Create `src/app/_layout.tsx` configuring the root Stack navigator (`(tabs)` + future modal/detail routes).
2. Create `src/app/(tabs)/_layout.tsx` with the 3-tab bottom bar matching Figure 1:
   - `Home` (`index`)
   - `Menu` (`menu`)
   - `Bookings` (`bookings`)
3. Add placeholder screens for `src/app/(tabs)/menu.tsx` and `src/app/(tabs)/bookings.tsx` so all 3 tabs work cleanly in Phase 1.

## Task Group 3: Home Screen UI
1. Build `src/app/(tabs)/index.tsx` matching `docs/wireframes/`:
   - Header / restaurant title: **Silk Road Kitchen**
   - Subtitle: **Tashkent Family Restaurant**
   - Warm restaurant/plov hero photo
   - Opening hours card: **Open daily 11:00–23:00**
   - Short friendly hint explaining pre-order benefit (plov takes 60 min; pre-order so it is ready on arrival)
   - Two large rounded primary/secondary buttons (`>= 56px` tall, `18pt` text):
     - **Book a table** (navigates to `/book-table` or shows coming-soon route placeholder until Phase 3)
     - **View menu** (switches to the `Menu` tab)
2. Run `npx tsc --noEmit` to verify zero TypeScript errors.
