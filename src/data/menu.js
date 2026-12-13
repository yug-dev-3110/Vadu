export const MENU_CATEGORIES = [
  'Top Seller',
  'Vada Pavs',
  'Samosas',
  'Sandwiches',
  'Sides & Chai',
  'Combos',
]

export const DISH_CATEGORIES = [
  'Vada Pavs',
  'Samosas',
  'Sandwiches',
  'Sides & Chai',
  'Combos',
]

export const COMBO_ITEM_ID = 'full-vadu-feast'

export const DEFAULT_ZOMATO_URL = 'https://www.zomato.com/'

export const LOCAL_IMAGE_PRESETS = [
  { label: 'Regular Vada Pav', url: '/images/regular-vadapav.png' },
  { label: 'Cheese Vada Pav', url: '/images/cheese-vadapav.png' },
  { label: 'Paneer Vada Pav', url: '/images/paneer-vadapav.png' },
  { label: 'Regular Samosa', url: '/images/regular-samosa.png' },
  { label: 'Cheese Samosa', url: '/images/cheese-samosa.png' },
  { label: 'Paneer Samosa', url: '/images/paneer-samosa.png' },
  { label: 'Veg Sandwich', url: '/images/veg-sandwich.png' },
  { label: 'French Fries', url: '/images/french-fries.png' },
  { label: 'Chai Glass', url: '/images/chai.png' },
  { label: 'Combo Feast', url: '/images/combo-hero.png' },
]

export const IMAGE_SCALE_PRESETS = [
  {
    label: 'Standard Dish (1.28x)',
    value: 'object-contain scale-[1.28]',
  },
  {
    label: 'Medium Dish (1.15x)',
    value: 'object-contain scale-[1.15]',
  },
  {
    label: 'Cutting Chai Small (60 ml)',
    value: 'object-contain origin-[50%_90%] scale-[0.74]',
  },
  {
    label: 'Full Chai Tall (120 ml)',
    value: 'object-contain origin-[50%_90%] scale-[1.08]',
  },
  {
    label: 'Combo Hero Framing',
    value: 'object-contain origin-[54%_10%] scale-[1.28]',
  },
  {
    label: 'Uploaded / Custom Photo (Cover)',
    value: 'object-cover',
  },
]

export const MENU_ITEMS = [
  {
    id: 'regular-vada-pav',
    name: 'Regular Vada Pav',
    category: 'Vada Pavs',
    price: 30,
    tag: 'OG Classic',
    spice: 2,
    topSellerRank: 2,
    topSellerBadge: '#2 Crowd Classic',
    description:
      'Crispy spiced batata vada tucked in soft pav with green & fiery lasun chutney.',
    image: '/images/regular-vadapav.png',
    imageClass: 'object-contain scale-[1.28]',
    zomatoUrl: DEFAULT_ZOMATO_URL,
  },
  {
    id: 'cheese-vada-pav',
    name: 'Cheese Vada Pav',
    category: 'Vada Pavs',
    price: 60,
    tag: 'Cheesy Pull',
    spice: 1,
    topSellerRank: 3,
    topSellerBadge: '#3 Melt Obsession',
    description:
      'Loaded with gooey melted cheese over our piping-hot signature vada.',
    image: '/images/cheese-vadapav.png',
    imageClass: 'object-contain scale-[1.28]',
    zomatoUrl: DEFAULT_ZOMATO_URL,
  },
  {
    id: 'paneer-vada-pav',
    name: 'Paneer Vada Pav',
    category: 'Vada Pavs',
    price: 70,
    tag: "Chef's Special",
    spice: 2,
    description:
      'A rich, soft paneer cube hidden inside our golden spiced batata vada.',
    image: '/images/paneer-vadapav.png',
    imageClass: 'object-contain scale-105',
    zomatoUrl: DEFAULT_ZOMATO_URL,
  },
  {
    id: 'regular-samosa',
    name: 'Regular Samosa',
    category: 'Samosas',
    price: 35,
    tag: 'Flaky Classic',
    spice: 2,
    isNew: true,
    description:
      'Golden, crispy samosas drizzled with tangy tamarind & fresh green mint chutney.',
    image: '/images/regular-samosa.png',
    imageClass: 'object-contain scale-[1.28]',
    zomatoUrl: DEFAULT_ZOMATO_URL,
  },
  {
    id: 'cheese-samosa',
    name: 'Cheese Samosa',
    category: 'Samosas',
    price: 65,
    tag: 'Melty Crunch',
    spice: 1,
    isNew: true,
    description:
      'Crisp pastry loaded with spiced potato and a gooey melted cheese pull.',
    image: '/images/cheese-samosa.png',
    imageClass: 'object-contain scale-[1.28]',
    zomatoUrl: DEFAULT_ZOMATO_URL,
  },
  {
    id: 'paneer-samosa',
    name: 'Paneer Samosa',
    category: 'Samosas',
    price: 75,
    tag: "Chef's Special",
    spice: 2,
    isNew: true,
    description:
      'Tender paneer cubes and spiced green peas tucked inside a crunchy golden crust.',
    image: '/images/paneer-samosa.png',
    imageClass: 'object-contain scale-[1.28]',
    zomatoUrl: DEFAULT_ZOMATO_URL,
  },
  {
    id: 'veg-sandwich',
    name: 'Veg Grilled Sandwich',
    category: 'Sandwiches',
    price: 60,
    tag: 'Bombay Grill',
    spice: 1,
    isNew: true,
    description:
      'Crisp golden grilled bread layered with cucumber, tomato, lettuce & green chutney.',
    image: '/images/veg-sandwich.png',
    imageClass: 'object-contain scale-[1.28]',
    zomatoUrl: DEFAULT_ZOMATO_URL,
  },
  {
    id: 'crispy-french-fries',
    name: 'Crispy French Fries',
    category: 'Sides & Chai',
    price: 75,
    tag: 'Golden Crunch',
    spice: 1,
    description:
      'Double-fried, salted to perfection, and impossible to share.',
    image: '/images/french-fries.png',
    imageClass: 'object-contain scale-[1.15]',
    zomatoUrl: DEFAULT_ZOMATO_URL,
  },
  {
    id: 'cutting-masala-chai',
    name: 'Cutting Masala Chai (60 ml)',
    category: 'Sides & Chai',
    price: 15,
    tag: '60 ml Cutting',
    spice: 0,
    description:
      'Authentic half-glass 60 ml street cutting chai brewed strong with crushed ginger & elaichi.',
    image: '/images/chai.png',
    imageClass: 'object-contain origin-[50%_90%] scale-[0.74]',
    zomatoUrl: DEFAULT_ZOMATO_URL,
  },
  {
    id: 'full-masala-chai',
    name: 'Full Kadak Masala Chai (120 ml)',
    category: 'Sides & Chai',
    price: 25,
    tag: '120 ml Full Glass',
    spice: 0,
    topSellerRank: 4,
    topSellerBadge: '#4 Chai Essential',
    description:
      'Generous 120 ml full glass of steaming kadak masala chai brewed with adrak, elaichi & love.',
    image: '/images/chai.png',
    imageClass: 'object-contain origin-[50%_90%] scale-[1.08]',
    zomatoUrl: DEFAULT_ZOMATO_URL,
  },
  {
    id: 'full-vadu-feast',
    name: 'The Full Vadu Feast',
    category: 'Combos',
    price: 149,
    tag: 'Best Value',
    spice: 2,
    topSellerRank: 1,
    topSellerBadge: '#1 Most Ordered',
    highlights: ['Regular & Cheese Vada Pav', 'Crispy Fries', 'Kadak Chai'],
    description:
      'Regular + Cheese Vada Pav, Crispy Fries & Steaming Chai — the ultimate foodie combo.',
    image: '/images/combo-hero.png',
    imageClass: 'object-contain origin-[54%_10%] scale-[1.28]',
    zomatoUrl: DEFAULT_ZOMATO_URL,
  },
]
