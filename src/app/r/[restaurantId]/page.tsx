import { MenuWrapper } from "./MenuWrapper";
import { getFullMenu } from "@/lib/menu";

interface PageProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function MenuPage({ params }: PageProps) {
  const { restaurantId } = await params;
  const initialMenu = await getFullMenu(restaurantId);

  return <MenuWrapper restaurantId={restaurantId} initialMenu={initialMenu} />;
}