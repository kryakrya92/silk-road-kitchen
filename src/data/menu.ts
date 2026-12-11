import { MenuCategory, MenuItem } from '@/types/models';

export const MENU_CATEGORIES: ('All' | MenuCategory)[] = [
  'All',
  'Mains',
  'Salads',
  'Drinks',
  'Desserts',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'plov',
    name: 'Tashkent Plov',
    category: 'Mains',
    price: 55000,
    prepTime: 60,
    description:
      'Slow-cooked rice pilaf in a cast-iron kazan with tender beef, sweet yellow carrots, chickpeas, and roasted garlic. Pre-order recommended.',
    image: require('../../assets/images/dish-plov.jpg'),
  },
  {
    id: 'shashlik',
    name: 'Beef Shashlik',
    category: 'Mains',
    price: 48000,
    prepTime: 25,
    description:
      'Charcoal-grilled marinated beef skewers served hot with marinated onions and warm tandoor flatbread.',
    image: require('../../assets/images/dish-shashlik.png'),
  },
  {
    id: 'lagman',
    name: 'Uyghur Lagman',
    category: 'Mains',
    price: 44000,
    prepTime: 30,
    description:
      'Hand-pulled wheat noodles in a rich aromatic beef and vegetable broth with bell peppers, celery, and fresh herbs.',
    image: require('../../assets/images/dish-lagman.png'),
  },
  {
    id: 'samsa',
    name: 'Tandoor Samsa (2 pcs)',
    category: 'Mains',
    price: 24000,
    prepTime: 20,
    description:
      'Golden flaky pastry pockets baked on the walls of a clay tandoor, filled with spiced hand-chopped beef and onions.',
    image: require('../../assets/images/dish-samsa.png'),
  },
  {
    id: 'achichuk',
    name: 'Achichuk Salad',
    category: 'Salads',
    price: 22000,
    prepTime: 10,
    description:
      'Classic refreshing Tashkent salad of thinly sliced ripe tomatoes, crisp red onions, and fragrant fresh basil.',
    image: require('../../assets/images/dish-achichuk.jpg'),
  },
  {
    id: 'green-tea',
    name: 'Green Tea with Lemon',
    category: 'Drinks',
    price: 12000,
    prepTime: 5,
    description:
      'Full ceramic pot of fragrant green tea served with fresh lemon slices and traditional piala bowls.',
    image: require('../../assets/images/dish-tea.png'),
  },
  {
    id: 'halva',
    name: 'Samarkand Halva',
    category: 'Desserts',
    price: 25000,
    prepTime: 5,
    description:
      'Rich traditional milk-and-nut halva topped with roasted pistachios and walnuts—ideal with tea.',
    image: require('../../assets/images/dish-halva.png'),
  },
];
