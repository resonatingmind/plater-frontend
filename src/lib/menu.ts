import { MenuItem, MenuCategory, Restaurant } from "@/types/menu";
import apiClient from "@/services/apiClient";

export async function getRestaurantById(publicId: string): Promise<Restaurant | null> {
  try {
    const response = await apiClient.get(`/guest/restaurant/${publicId}`);
    const data = response.data.data;
    if (!data) return null;
    const restData = data.restaurant || data;
    return {
      id: restData.id,
      name: restData.name,
      slug: restData.publicId,
      logoUrl: restData.logoUrl,
      bannerUrl: null,
      acceptingOrders: restData.isActive,
      acceptUPI: restData.acceptUPI,
      currency: restData.currency,
      _originalData: data,
    } as any;
  } catch (error) {
    return null;
  }
}

export async function getMenuCategoriesWithItems(publicId: string): Promise<MenuCategory[]> {
  try {
    const response = await apiClient.get(`/guest/restaurant/${publicId}`);
    const data = response.data.data;
    if (!data || !data.categories) return [];

    return data.categories.map((cat: any) => ({
      id: cat.id,
      name: cat.name,
      sortOrder: cat.position,
      items: cat.items.map((item: any) => ({
        id: item.id,
        name: item.name,
        description: item.description,
        price: item.price,
        discountedPrice: null,
        imageUrl: item.imageUrl,
        foodType: item.foodType,
        status: item.isAvailable ? 'AVAILABLE' : 'SOLD_OUT',
        isBestseller: item.isBestseller || false,
        isSpicy: false,
        allergens: [],
        calories: null,
        tags: [],
        customizationGroups: []
      }))
    }));
  } catch (error) {
    return [];
  }
}

export async function getFeaturedItems(publicId: string): Promise<MenuItem[]> {
  const categories = await getMenuCategoriesWithItems(publicId);
  const allItems = categories.flatMap(c => c.items);
  return allItems.slice(0, 5);
}

export async function getFullMenu(publicId: string, tableCode?: string) {
  try {
    const response = await apiClient.get(`/guest/restaurant/${publicId}`, {
      params: { tableCode }
    });
    const data = response.data.data;
    if (!data) return { restaurant: null, categories: [], featuredItems: [] };

    const restData = data.restaurant || data; // Fallback for safety if structure is unpredictable
    const restaurant = {
      id: restData.id,
      name: restData.name,
      slug: restData.publicId,
      logoUrl: restData.logoUrl,
      bannerUrl: null,
      acceptingOrders: restData.isActive,
      acceptUPI: restData.acceptUPI,
      currency: restData.currency,
      _originalData: data,
    } as any;

    const categories = (data.categories || []).map((cat: any) => ({
      id: cat.id,
      name: cat.name,
      sortOrder: cat.position,
      items: (cat.items || []).map((item: any) => ({
        id: item.id,
        name: item.name,
        description: item.description,
        price: item.price,
        discountedPrice: null,
        imageUrl: item.imageUrl,
        foodType: item.foodType,
        status: item.isAvailable ? 'AVAILABLE' : 'SOLD_OUT',
        isBestseller: item.isBestseller || false,
        isSpicy: false,
        allergens: [],
        calories: null,
        tags: [],
        customizationGroups: []
      }))
    }));

    const allItems = categories.flatMap((c: any) => c.items);
    const featuredItems = allItems.slice(0, 5);

    const table = data.table || null;

    return { restaurant, categories, featuredItems, table };
  } catch (error) {
    console.error("Failed to fetch full menu:", error);
    return { restaurant: null, categories: [], featuredItems: [] };
  }
}

export async function getTableByToken(token: string) {
  return { id: token, name: `Table ${token}` };
}