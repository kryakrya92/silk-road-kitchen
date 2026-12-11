# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript (strict mode) | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** (SDK 58) | One codebase for Android, iPhone, and Web (Aziza's requirement) |
| Navigation | Expo Router (file-based, bottom tabs + stack screens) | Comes with the default Expo template and matches the 3-tab wireframe (`Home`, `Menu`, `Bookings`) |
| Data | Local mock data in TypeScript (`src/data/menu.ts`, `src/data/tables.ts`) | Fast, predictable, works offline without a backend server |
| Saving bookings | `@react-native-async-storage/async-storage` + React Context (`src/context/BookingContext.tsx`) | Persists bookings and pre-orders on the phone across app restarts |
| Styling | React Native `StyleSheet` with central theme tokens (`src/theme/tokens.ts`) | Zero extra UI library overhead; easy for a first-year student to read |

## Brand & Accessibility Guidelines (for Aziza's parents)
- **Palette:** Warm Silk Road theme — Cream background (`#FAF6F0`), Card white (`#FFFFFF`), Terracotta primary (`#B84A27`), Saffron gold accent (`#D4942A`), Deep charcoal text (`#1F1B18`), Muted slate secondary text (`#5C534A`), Success forest green (`#256D43`), Border (`#E5DDD3`).
- **Touch targets & readability:** Primary buttons are at least `56px` tall (`minHeight: 56`) with `18pt` bold text; body text is `16pt–18pt`; prices are formatted clearly with thousands separators in `UZS` (e.g., `55,000 UZS`).

## Data model
Follows the UML class diagram in `docs/uml/class-diagram.png`:
- `Customer`: `name: string`, `phone: string`
- `Table`: `id: string`, `number: number`, `seats: number`
- `MenuItem`: `id: string`, `name: string`, `category: 'Mains' | 'Salads' | 'Drinks' | 'Desserts'`, `price: number` (UZS), `prepTime: number` (minutes), `description: string`, `image: ImageSourcePropType`
- `OrderItem`: `menuItem: MenuItem`, `quantity: number`, `subtotal(): number`
- `PreOrder`: `createdAt: string`, `items: OrderItem[]`, `total(): number`, `kitchenStartTime(bookingTime: string): string`
- `Booking`: `id: string`, `confirmationNumber: string`, `customer: Customer`, `table: Table`, `date: string`, `time: string`, `guests: number`, `status: 'requested' | 'confirmed' | 'cancelled'`, `preOrder?: PreOrder`
- `BookingService` (`src/services/bookingService.ts`): `findFreeTable(date, time, guests, existingBookings)`, `suggestAlternativeTimes(date, time, guests, existingBookings)`, `computeKitchenStartTime(bookingTime, items)`

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app (Android) or Camera app (iPhone), or press `w` to open the app in a web browser.
- TypeScript verification: `npx tsc --noEmit`

## What we are not using
- No backend server, REST API, or remote database in the first version
- No third-party UI component libraries (plain React Native `View`, `Text`, `Pressable`, `ScrollView`, `TextInput`, `Image`)
- No online payment SDKs
