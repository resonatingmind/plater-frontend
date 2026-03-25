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
