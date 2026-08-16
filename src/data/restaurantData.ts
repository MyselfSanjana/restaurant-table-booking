import { MenuItem, GalleryItem } from '../types.js';

export const RESTAURANT_INFO = {
  name: 'Aura Dining',
  tagline: 'Indian food, made with care',
  description: 'Enjoy fresh, flavorful Indian dishes in the heart of C-Scheme, Jaipur. We bring together fresh ingredients, authentic spices, and warm hospitality for a memorable dining experience.',
  address: 'Plot 18, Ashok Marg, C-Scheme, Jaipur, Rajasthan 302001, India',
  phone: '+91 141 256 8900',
  mobile: '+91 98290 14820',
  email: 'contact@auradining.in',
  openingHours: [
    { days: 'Monday – Thursday', lunch: '12:30 PM – 3:45 PM', dinner: '7:00 PM – 11:15 PM' },
    { days: 'Friday – Saturday', lunch: '12:30 PM – 4:00 PM', dinner: '7:00 PM – 11:45 PM' },
    { days: 'Sunday', lunch: '12:00 PM – 4:00 PM', dinner: '6:45 PM – 11:00 PM' }
  ],
  stats: [
    { label: 'Years of Great Food', value: '10+' },
    { label: 'Curated Dishes', value: '42' },
    { label: 'Fresh Spices & Ingredients', value: '28' },
    { label: 'Happy Guests Served', value: '85k+' }
  ]
};

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'starter-1',
    name: 'Paneer Tikka',
    category: 'Starters',
    price: 380,
    description: 'Tandoor-grilled cottage cheese cubes marinated in spiced yogurt and mustard oil, served with mint chutney.',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegetarian', "Chef Special"],
    dietary: 'Vegetarian'
  },
  {
    id: 'starter-2',
    name: 'Dahi Ke Kebab',
    category: 'Starters',
    price: 340,
    description: 'Crispy patties made from spiced hung yogurt and roasted gram flour, served with fresh mint dip.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegetarian', 'Popular'],
    dietary: 'Vegetarian'
  },
  {
    id: 'starter-3',
    name: 'Tandoori Chicken',
    category: 'Starters',
    price: 460,
    description: 'Tender chicken marinated in yogurt, garlic, and freshly ground spices, roasted in the clay tandoor.',
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80',
    tags: ["Chef Special", 'Gluten-Free'],
    isChefSpecial: true,
    dietary: 'Chef Specialty'
  },
  {
    id: 'starter-4',
    name: 'Galouti Kebab',
    category: 'Starters',
    price: 520,
    description: 'Tender minced lamb patties blended with aromatic spices, served with fresh mint chutney.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    tags: ['Signature', 'Popular'],
    dietary: 'Chef Specialty'
  },

  // Main Course
  {
    id: 'main-1',
    name: 'Rajasthani Laal Maas',
    category: 'Main Course',
    price: 580,
    description: 'Classic slow-cooked mutton curry prepared with whole red chilies and garlic in desi ghee.',
    image: 'https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=800&q=80',
    tags: ["Chef Special", 'Gluten-Free'],
    isChefSpecial: true,
    dietary: 'Chef Specialty'
  },
  {
    id: 'main-2',
    name: 'Dal Makhani',
    category: 'Main Course',
    price: 380,
    description: 'Black lentils slow-cooked with fresh tomatoes, butter, and cream for a rich, comforting flavour.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegetarian', 'Popular'],
    dietary: 'Vegetarian'
  },
  {
    id: 'main-3',
    name: 'Paneer Lababdar',
    category: 'Main Course',
    price: 420,
    description: 'Fresh paneer cubes simmered in a rich tomato and onion gravy with kasuri methi.',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegetarian'],
    dietary: 'Vegetarian'
  },
  {
    id: 'main-4',
    name: 'Butter Chicken',
    category: 'Main Course',
    price: 480,
    description: 'Tandoori chicken pieces in a smooth tomato and cashew butter sauce with fenugreek.',
    image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80',
    tags: ['Signature', 'Popular'],
    dietary: 'Chef Specialty'
  },
  {
    id: 'main-5',
    name: 'Gatte Ki Sabzi',
    category: 'Main Course',
    price: 360,
    description: 'Traditional gram flour dumplings simmered in a spiced yogurt gravy.',
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegetarian'],
    dietary: 'Vegetarian'
  },
  {
    id: 'main-6',
    name: 'Mutton Dum Biryani',
    category: 'Main Course',
    price: 540,
    description: 'Fragrant basmati rice layered with spiced mutton, herbs, and saffron, slow-cooked in a sealed handi.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    tags: ['Signature'],
    dietary: 'Chef Specialty'
  },

  // Breads
  {
    id: 'bread-1',
    name: 'Garlic Butter Naan',
    category: 'Breads',
    price: 90,
    description: 'Freshly baked leavened bread topped with minced garlic and brushed with melted butter.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegetarian', 'Tandoor']
  },
  {
    id: 'bread-2',
    name: 'Butter Naan',
    category: 'Breads',
    price: 80,
    description: 'Soft tandoor-baked flatbread brushed with butter.',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegetarian']
  },
  {
    id: 'bread-3',
    name: 'Tandoori Roti',
    category: 'Breads',
    price: 50,
    description: 'Crisp whole wheat flatbread baked in the clay tandoor, brushed with ghee.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegetarian', 'Whole Wheat']
  },
  {
    id: 'bread-4',
    name: 'Laccha Paratha',
    category: 'Breads',
    price: 95,
    description: 'Layered whole wheat paratha seasoned with roasted ajwain and mint.',
    image: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegetarian']
  },

  // Desserts
  {
    id: 'dessert-1',
    name: 'Gulab Jamun with Rabdi',
    category: 'Desserts',
    price: 220,
    description: 'Warm gulab jamun soaked in cardamom syrup, served with chilled rabdi.',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular', 'Vegetarian'],
    dietary: 'Vegetarian'
  },
  {
    id: 'dessert-2',
    name: 'Rasmalai',
    category: 'Desserts',
    price: 260,
    description: 'Soft cottage cheese discs in sweetened saffron milk garnished with pistachios.',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegetarian', 'Popular'],
    dietary: 'Vegetarian'
  },
  {
    id: 'dessert-3',
    name: 'Gajar Ka Halwa',
    category: 'Desserts',
    price: 240,
    description: 'Warm carrot pudding prepared with milk, mawa, cashews, and green cardamom.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegetarian', 'Special'],
    dietary: 'Vegetarian'
  },
  {
    id: 'dessert-4',
    name: 'Kesar Pista Kulfi',
    category: 'Desserts',
    price: 220,
    description: 'Creamy traditional kulfi flavoured with saffron, almonds, and pistachios.',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegetarian'],
    dietary: 'Vegetarian'
  },

  // Beverages
  {
    id: 'bev-1',
    name: 'Badam Thandai',
    category: 'Beverages',
    price: 190,
    description: 'Chilled spiced milk drink with almonds, fennel seeds, and saffron.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular', 'Signature']
  },
  {
    id: 'bev-2',
    name: 'Masala Chaas',
    category: 'Beverages',
    price: 140,
    description: 'Refreshing spiced buttermilk with roasted cumin, mint, and rock salt.',
    image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80',
    tags: ['Refreshing', 'Vegetarian']
  },
  {
    id: 'bev-3',
    name: 'Rose Lassi',
    category: 'Beverages',
    price: 180,
    description: 'Thick sweet yogurt drink infused with fragrant rose syrup and cardamom.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular']
  },
  {
    id: 'bev-4',
    name: 'Kashmiri Kahwa',
    category: 'Beverages',
    price: 160,
    description: 'Aromatic green tea brewed with cinnamon, cardamom pods, saffron, and crushed almonds.',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
    tags: ['Hot Tea', 'Herbal']
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Main Dining Room',
    category: 'Interior',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    description: 'Comfortable seating with warm lighting, contemporary Indian accents, and a relaxed atmosphere.'
  },
  {
    id: 'gal-2',
    title: 'Courtyard Patio',
    category: 'Ambience',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=80',
    description: 'Open-air patio dining in C-Scheme, ideal for breezy evenings and casual dinners.'
  },
  {
    id: 'gal-3',
    title: 'Open Tandoor Kitchen',
    category: 'Food',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    description: 'Our kitchen team baking fresh tandoori breads, roasts, and flavorful curries.'
  },
  {
    id: 'gal-4',
    title: 'Restaurant Space',
    category: 'Ambience',
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1200&q=80',
    description: 'A clean, modern space designed for comfortable dining with family and friends.'
  },
  {
    id: 'gal-5',
    title: 'Dal Makhani & Signature Dishes',
    category: 'Food',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=80',
    description: 'Rich, slow-simmered Dal Makhani and tandoori specialties served fresh.'
  },
  {
    id: 'gal-6',
    title: 'Private Dining Room',
    category: 'Interior',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80',
    description: 'A dedicated dining room suited for private parties, family gatherings, and group dinners.'
  }
];
