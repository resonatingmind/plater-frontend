import { notFound } from "next/navigation";
import { 
  getRestaurantBySlug, 
  getMenuCategoriesWithItems, 
  getFeaturedItems, 
  getTableByToken 
} from "@/lib/menu";
import { MenuPageClient } from "./MenuPageClient";

// 1. Define the types for the Page Props (Next.js 15 standard)
interface PageProps {
  params: Promise<{ restaurantSlug: string }>,
  searchParams: Promise<{ t?: string; table?: string }>;
}

export default async function MenuPage({ params, searchParams }: PageProps) {
  // 2. Await both Promises immediately
  const { restaurantSlug } = await params;
  const resolvedSearchParams = await searchParams;
  const tableToken = resolvedSearchParams.t || resolvedSearchParams.table;

  // 3. Fetch restaurant first (since other fetches depend on its ID)
  const restaurant = await getRestaurantBySlug(restaurantSlug);
  
  if (!restaurant) {
    notFound();
  }
  
  // 4. Handle "Closed" state early
  if (!restaurant.acceptingOrders) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center">
        <h1 className="text-2xl font-bold mb-2">Kitchen is Closed</h1>
        <p className="text-muted-foreground">This restaurant is currently not accepting orders.</p>
      </div>
    );
  }

  // 5. Fetch categories, featured items, and table info in parallel
  // Note: We use the restaurant.id from the first fetch here
  const [categories, featuredItems, table] = await Promise.all([
    getMenuCategoriesWithItems(restaurant.id),
    getFeaturedItems(restaurant.id),
    tableToken ? getTableByToken(tableToken) : Promise.resolve(null),
  ]);

  return (
    <MenuPageClient
      restaurant={restaurant}
      categories={categories}
      featuredItems={featuredItems}
      table={table ? { name: table.name } : null}
      tableToken={tableToken}
    />
  );
}