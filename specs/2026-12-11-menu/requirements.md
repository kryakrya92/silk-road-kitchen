# Requirements — Phase 2: Menu & Dish Details

## Context
Phase 2 implements the Menu and Dish Details wireframes so guests can browse dishes with photos, prep times, and prices in UZS, and select quantities for their pre-order.

## Functional Requirements
- `src/types/models.ts` mirrors the UML Class Diagram classes and attributes.
- Menu screen displays dishes with photo, name, category, prep time in minutes, and price in UZS.
- Guests can filter by category (`All`, `Mains`, `Salads`, `Drinks`, `Desserts`) or browse all sections.
- Tapping any dish opens `Dish Details` (`/dish/[id]`) showing full photo, description, prep time, price in UZS, a quantity stepper, and an `Add to pre-order` button.
- Adding a dish stores it in the shared pre-order draft state.
