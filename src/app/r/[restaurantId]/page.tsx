import { MenuWrapper } from "./MenuWrapper";
import { getFullMenu } from "@/lib/menu";

interface PageProps {
  params: Promise<{ restaurantId: string }>;
  searchParams: Promise<{ tableCode?: string; tableId?: string }>;
}

export default async function MenuPage({ params, searchParams }: PageProps) {
  const { restaurantId } = await params;
  const { tableCode, tableId } = await searchParams;
  const initialMenu = await getFullMenu(restaurantId, tableCode || tableId);

  return <MenuWrapper restaurantId={restaurantId} initialMenu={initialMenu} />;
}