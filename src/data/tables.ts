import { Booking, Table } from '@/types/models';

export const RESTAURANT_TABLES: Table[] = [
  { id: 't1', number: 1, seats: 2 },
  { id: 't2', number: 2, seats: 4 },
  { id: 't3', number: 3, seats: 4 },
  { id: 't4', number: 4, seats: 6 },
  { id: 't5', number: 5, seats: 8 },
];

export const AVAILABLE_DATES = [
  'Fri, Dec 18',
  'Sat, Dec 19',
  'Sun, Dec 20',
  'Mon, Dec 21',
];

export const AVAILABLE_TIMES = [
  '12:00',
  '13:30',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
  '21:00',
];

/**
 * Pre-existing bookings so busy Friday/Saturday slots behave realistically.
 * Note: On Fri, Dec 18 at 18:00, all 4+ seat tables are taken so guests can test
 * the "no table free -> suggested alternative time" flow, while 19:00 has Table #2/#3/#4 free!
 */
export const INITIAL_SEED_BOOKINGS: Booking[] = [
  {
    id: 'seed-1',
    confirmationNumber: 'SRK-1018',
    customer: { name: 'Dilnoza Karimova', phone: '+998 90 123 45 67' },
    table: RESTAURANT_TABLES[1], // Table 2 (4 seats)
    date: 'Fri, Dec 18',
    time: '18:00',
    guests: 4,
    status: 'confirmed',
  },
  {
    id: 'seed-2',
    confirmationNumber: 'SRK-1019',
    customer: { name: 'Rustam Alimov', phone: '+998 93 555 22 11' },
    table: RESTAURANT_TABLES[2], // Table 3 (4 seats)
    date: 'Fri, Dec 18',
    time: '18:00',
    guests: 4,
    status: 'confirmed',
  },
  {
    id: 'seed-3',
    confirmationNumber: 'SRK-1020',
    customer: { name: 'Madina Tursunova', phone: '+998 97 777 88 99' },
    table: RESTAURANT_TABLES[3], // Table 4 (6 seats)
    date: 'Fri, Dec 18',
    time: '18:00',
    guests: 5,
    status: 'confirmed',
  },
  {
    id: 'seed-4',
    confirmationNumber: 'SRK-1021',
    customer: { name: 'Sardorbek Rakhimov', phone: '+998 91 222 33 44' },
    table: RESTAURANT_TABLES[4], // Table 5 (8 seats)
    date: 'Fri, Dec 18',
    time: '18:00',
    guests: 7,
    status: 'confirmed',
  },
];
