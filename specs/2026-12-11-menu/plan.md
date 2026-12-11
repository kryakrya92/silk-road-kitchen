# Plan — Phase 2: Menu & Dish Details

## Task Group 1: Domain Types & Formatters
1. Create `src/types/models.ts` matching the UML class diagram (`Customer`, `Table`, `MenuItem`, `OrderItem`, `PreOrder`, `Booking`, `BookingStatus`) plus pure helpers (`formatUZS`, `orderItemSubtotal`, `preOrderTotal`, `computeKitchenStartTime`).
2. Create `src/context/BookingContext.tsx` (Phase 2 slice: `draftItems`, `addDishToPreOrder`, `updateDishQuantity`, `clearDraftPreOrder`) and wrap the app in `src/app/_layout.tsx` so "Add to pre-order" on Dish Details immediately updates state.

## Task Group 2: Menu Mock Data & Assets
1. Create `src/data/menu.ts` with Uzbek restaurant dishes across `Mains`, `Salads`, `Drinks`, and `Desserts` with realistic UZS prices, prep times (e.g. Tashkent Plov 60 min, Achichuk Salad 10 min), descriptions, and local images.

## Task Group 3: Menu & Dish Details Screens
1. Replace `src/app/(tabs)/menu.tsx` with the full Menu screen:
   - Category filter pills (`All`, `Mains`, `Salads`, `Drinks`, `Desserts`)
   - Dish cards showing photo, dish name, prep time, price in UZS, and quick badge if already in pre-order
   - Sticky/visible banner at bottom when pre-order has items, linking to `/pre-order` (stub/ready in Phase 4)
2. Create `src/app/dish/[id].tsx` (Dish Details screen):
   - Large dish photo, category, prep time, price in UZS, description
   - Accessible quantity stepper (`-` / `+`, `48px` buttons)
   - Large `Add to pre-order` button (`>= 56px`, `18pt`) that saves the quantity and returns or lets the guest keep browsing.
3. Run `npx tsc --noEmit`.
