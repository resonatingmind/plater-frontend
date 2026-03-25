import { MenuItem, MenuCategory, Restaurant } from "@/types/menu";

export const MOCK_RESTAURANT: Restaurant = {
  id: 'rest-001',
  name: 'Spice Garden',
  slug: 'spice-garden',
  logoUrl: null,
  bannerUrl: null,
  acceptingOrders: true,
  currency: 'INR'
};

export const MOCK_CATEGORIES: MenuCategory[] = [
  {
    id: 'cat-001',
    name: 'Starters',
    sortOrder: 1,
    items: [
      {
        id: 'item-001',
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
        id: 'item-002',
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
    id: 'cat-002',
    name: 'Main Course',
    sortOrder: 2,
    items: [
      {
        id: 'item-003',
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
      },
      {
        id: 'item-004',
        name: 'Butter Chicken',
        description: 'The classic Indian chicken dish in a silky smooth tomato makhani gravy',
        price: 350,
        discountedPrice: null,
        imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400',
        foodType: 'NON_VEG',
        status: 'AVAILABLE',
        isPopular: true,
        isSpicy: false,
        allergens: ['dairy', 'nuts'],
        calories: 680,
        tags: ['bestseller'],
        customizationGroups: []
      }
    ]
  },
  {
    id: 'cat-003',
    name: 'Breads',
    sortOrder: 3,
    items: [
      {
        id: 'item-005',
        name: 'Butter Naan',
        description: 'Traditional leavened clay oven bread brushed with fresh butter',
        price: 45,
        discountedPrice: null,
        imageUrl: 'https://images.unsplash.com/photo-1601050690597-df056fb01793?w=400',
        foodType: 'VEG',
        status: 'AVAILABLE',
        isPopular: true,
        isSpicy: false,
        allergens: ['gluten', 'dairy'],
        calories: 180,
        tags: [],
        customizationGroups: []
      },
      {
        id: 'item-006',
        name: 'Garlic Naan',
        description: 'Soft naan topped with minced garlic and fresh coriander',
        price: 55,
        discountedPrice: null,
        imageUrl: 'https://images.unsplash.com/photo-1623114112815-37651a54655f?w=400',
        foodType: 'VEG',
        status: 'AVAILABLE',
        isPopular: false,
        isSpicy: false,
        allergens: ['gluten', 'dairy'],
        calories: 195,
        tags: ['popular'],
        customizationGroups: []
      }
    ]
  },
  {
    id: 'cat-004',
    name: 'Rice & Biryani',
    sortOrder: 4,
    items: [
      {
        id: 'item-007',
        name: 'Hyderabadi Chicken Biryani',
        description: 'Fragrant basmati rice layered with marinated chicken and aromatic spices',
        price: 380,
        discountedPrice: 350,
        imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?w=400',
        foodType: 'NON_VEG',
        status: 'AVAILABLE',
        isPopular: true,
        isSpicy: true,
        allergens: ['dairy'],
        calories: 750,
        tags: ['bestseller', 'spicy'],
        customizationGroups: []
      },
      {
        id: 'item-008',
        name: 'Jeera Rice',
        description: 'Steamed basmati rice tempered with cumin seeds and ghee',
        price: 150,
        discountedPrice: null,
        imageUrl: 'https://images.unsplash.com/photo-1645177623570-ad4b5a07999b?w=400',
        foodType: 'VEG',
        status: 'AVAILABLE',
        isPopular: false,
        isSpicy: false,
        allergens: ['dairy'],
        calories: 320,
        tags: [],
        customizationGroups: []
      }
    ]
  },
  {
    id: 'cat-005',
    name: 'Beverages',
    sortOrder: 5,
    items: [
      {
        id: 'item-009',
        name: 'Mango Lassi',
        description: 'Classic creamy yogurt drink blended with sweet Alphonso mangoes',
        price: 110,
        discountedPrice: null,
        imageUrl: 'https://images.unsplash.com/photo-1571006682858-39d77795004e?w=400',
        foodType: 'VEG',
        status: 'AVAILABLE',
        isPopular: true,
        isSpicy: false,
        allergens: ['dairy'],
        calories: 220,
        tags: ['refreshing'],
        customizationGroups: []
      },
      {
        id: 'item-010',
        name: 'Masala Chai',
        description: 'Strong tea brewed with milk and a secret blend of spices',
        price: 40,
        discountedPrice: null,
        imageUrl: 'https://images.unsplash.com/photo-1594631252845-29fc4586c557?w=400',
        foodType: 'VEG',
        status: 'AVAILABLE',
        isPopular: false,
        isSpicy: false,
        allergens: ['dairy'],
        calories: 85,
        tags: [],
        customizationGroups: []
      }
    ]
  }
];

export async function getRestaurantBySlug(slug: string): Promise<Restaurant | null> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  if (slug === MOCK_RESTAURANT.slug) return MOCK_RESTAURANT;
  return null;
}

export async function getMenuCategoriesWithItems(restaurantId: string): Promise<MenuCategory[]> {
  await new Promise(resolve => setTimeout(resolve, 800));
  return MOCK_CATEGORIES;
}

export async function getFeaturedItems(restaurantId: string): Promise<MenuItem[]> {
  const allItems = MOCK_CATEGORIES.flatMap(c => c.items);
  return allItems.filter(item => item.isPopular).slice(0, 5);
}

export async function getTableByToken(token: string) {
  return { id: 'table-7', name: 'Table 7' };
}
