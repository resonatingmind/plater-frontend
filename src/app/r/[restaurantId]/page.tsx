import { MenuWrapper } from "./MenuWrapper";

interface PageProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function MenuPage({ params }: PageProps) {
  const { restaurantId } = await params;

  return <MenuWrapper restaurantId={restaurantId} />;
}