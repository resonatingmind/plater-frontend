import { MenuItem, MenuCategory, Restaurant } from "@/types/menu";

export const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: 'rest-001',
    name: 'Spice Garden',
    slug: 'spice-garden',
    logoUrl: null,
    bannerUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200',
    acceptingOrders: true,
    currency: 'INR'
  },
  {
    id: 'rest-002',
    name: 'Burger House',
    slug: 'burger-house',
    logoUrl: null,
    bannerUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200',
    acceptingOrders: true,
    currency: 'USD'
  },
  {
    id: 'rest-003',
    name: 'Pizza Palace',
    slug: 'pizza-palace',
    logoUrl: null,
    bannerUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200',
    acceptingOrders: true,
    currency: 'EUR'
  }
];

export const INDIAN_CATEGORIES: MenuCategory[] = [
  {
    id: 'cat-in-001',
    name: 'Starters',
    sortOrder: 1,
    items: [
      {
        id: 'item-in-001',
        name: 'Samosa Chaat',
        description: 'Crispy samosas crushed and topped with mint chutney, tamarind, and spiced yogurt',
        price: 120,
        discountedPrice: null,
        imageUrl: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400',
        foodType: 'VEG',
        status: 'AVAILABLE',
        isPopular: true,
        isSpicy: false,
        allergens: ['gluten', 'dairy'],
        calories: 280,
        tags: ['bestseller'],
        customizationGroups: []
      },
      {
        id: 'item-in-002',
        name: 'Chicken Tikka',
        description: 'Juicy chicken thighs marinated in yogurt and spices, grilled to perfection',
        price: 320,
        discountedPrice: 380,
        imageUrl: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400',
        foodType: 'NON_VEG',
        status: 'AVAILABLE',
        isPopular: true,
        isSpicy: true,
        allergens: ['dairy'],
        calories: 450,
        tags: ['popular', 'spicy'],
        customizationGroups: []
      }
    ]
  },
  {
    id: 'cat-in-002',
    name: 'Main Course',
    sortOrder: 2,
    items: [
      {
        id: 'item-in-003',
        name: 'Paneer Butter Masala',
        description: 'Rich and creamy tomato-based gravy with soft paneer cubes',
        price: 280,
        discountedPrice: null,
        imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400',
        foodType: 'VEG',
        status: 'AVAILABLE',
        isPopular: false,
        isSpicy: false,
        allergens: ['dairy', 'nuts'],
        calories: 520,
        tags: [],
        customizationGroups: []
      }
    ]
  }
];

export const BURGER_CATEGORIES: MenuCategory[] = [
  {
    id: 'cat-br-001',
    name: 'Burgers',
    sortOrder: 1,
    items: [
      {
        id: 'item-br-001',
        name: 'Classic Cheeseburger',
        description: '100% beef patty with cheddar cheese, lettuce, tomato, and our secret sauce',
        price: 12,
        discountedPrice: null,
        imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
        foodType: 'NON_VEG',
        status: 'AVAILABLE',
        isPopular: true,
        isSpicy: false,
        allergens: ['gluten', 'dairy'],
        calories: 650,
        tags: ['classic'],
        customizationGroups: []
      },
      {
        id: 'item-br-002',
        name: 'Spicy Zinger Burger',
        description: 'Crispy fried chicken breast with jalapeños and spicy mayo',
        price: 14,
        discountedPrice: null,
        imageUrl: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?w=400',
        foodType: 'NON_VEG',
        status: 'AVAILABLE',
        isPopular: true,
        isSpicy: true,
        allergens: ['gluten'],
        calories: 720,
        tags: ['spicy'],
        customizationGroups: []
      }
    ]
  },
  {
    id: 'cat-br-002',
    name: 'Sides',
    sortOrder: 2,
    items: [
      {
        id: 'item-br-003',
        name: 'Truffle Fries',
        description: 'Hand-cut fries tossed in truffle oil and parmesan cheese',
        price: 6,
        discountedPrice: null,
        imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400',
        foodType: 'VEG',
        status: 'AVAILABLE',
        isPopular: true,
        isSpicy: false,
        allergens: ['dairy'],
        calories: 450,
        tags: ['sides'],
        customizationGroups: []
      }
    ]
  }
];

export const PIZZA_CATEGORIES: MenuCategory[] = [
  {
    id: 'cat-pz-001',
    name: 'Signature Pizzas',
    sortOrder: 1,
    items: [
      {
        id: 'item-pz-001',
        name: 'Margherita',
        description: 'San Marzano tomatoes, fresh mozzarella, fresh basil, and extra virgin olive oil',
        price: 18,
        discountedPrice: 15,
        imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad50?w=400',
        foodType: 'VEG',
        status: 'AVAILABLE',
        isPopular: true,
        isSpicy: false,
        allergens: ['gluten', 'dairy'],
        calories: 800,
        tags: ['classic'],
        customizationGroups: []
      },
      {
        id: 'item-pz-002',
        name: 'Double Pepperoni',
        description: 'Loaded with crispy pepperoni and aged mozzarella on our signature crust',
        price: 22,
        discountedPrice: null,
        imageUrl: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400',
        foodType: 'NON_VEG',
        status: 'AVAILABLE',
        isPopular: true,
        isSpicy: true,
        allergens: ['gluten', 'dairy'],
        calories: 950,
        tags: ['bestseller'],
        customizationGroups: []
      }
    ]
  }
];

export async function getRestaurantBySlug(slug: string): Promise<Restaurant | null> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  const restaurant = MOCK_RESTAURANTS.find(r => r.slug === slug);
  return restaurant || null;
}

export async function getMenuCategoriesWithItems(restaurantId: string): Promise<MenuCategory[]> {
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const restaurant = MOCK_RESTAURANTS.find(r => r.id === restaurantId);
  if (!restaurant) return INDIAN_CATEGORIES; // Fallback

  switch (restaurant.slug) {
    case 'burger-house':
      return BURGER_CATEGORIES;
    case 'pizza-palace':
      return PIZZA_CATEGORIES;
    case 'spice-garden':
    default:
      return INDIAN_CATEGORIES;
  }
}

export async function getFeaturedItems(restaurantId: string): Promise<MenuItem[]> {
  const categories = await getMenuCategoriesWithItems(restaurantId);
  const allItems = categories.flatMap(c => c.items);
  return allItems.filter(item => item.isPopular).slice(0, 5);
}

export async function getTableByToken(token: string) {
  return { id: 'table-7', name: 'Table 7' };
}