import { notFound } from "next/navigation";
import { getRestaurantBySlug, getMenuCategoriesWithItems } from "@/lib/menu";
import { ItemDetailClient } from "@/components/menu/ItemDetailSheet";

export default async function ItemPage({
  params,
}: {
  params: Promise<{ restaurantId: string; itemId: string }>;
}) {
  const { restaurantId, itemId } = await params;

  const restaurant = await getRestaurantBySlug(restaurantId);
  if (!restaurant) notFound();

  const categories = await getMenuCategoriesWithItems(restaurant.id);
  const item = categories
    .flatMap((c) => c.items)
    .find((i) => i.id === itemId);

  if (!item) notFound();

  return <ItemDetailClient item={item} restaurant={restaurant} />;
}
