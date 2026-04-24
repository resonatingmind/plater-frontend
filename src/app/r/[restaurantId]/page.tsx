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

  return (
    <>
      <link 
        rel="preload" 
        href={`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"}/guest/restaurant/${restaurantId}`} 
        as="fetch" 
        crossOrigin="anonymous" 
      />
      <MenuWrapper restaurantId={restaurantId} initialMenu={initialMenu} />
    </>
  );
}