import { Metadata } from "next";
import { MenuWrapper } from "./MenuWrapper";
import { getFullMenu } from "@/lib/menu";

interface PageProps {
  params: Promise<{ restaurantId: string }>;
  searchParams: Promise<{ tableCode?: string; tableId?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { restaurantId } = await params;
  const menuData = await getFullMenu(restaurantId);
  const restaurant = menuData.restaurant;

  if (!restaurant) {
    return {
      title: "Restaurant Not Found",
    };
  }

  const description = `${restaurant.name} - Order online via QR code. Browse our menu and pay seamlessly. Located in ${restaurant._originalData?.restaurant?.city || 'India'}.`;

  return {
    title: restaurant.name,
    description: description,
    openGraph: {
      title: `${restaurant.name} | Plater`,
      description: description,
      images: restaurant.logoUrl ? [restaurant.logoUrl] : [],
    },
    alternates: {
      canonical: `/r/${restaurantId}`,
    },
  };
}

export default async function MenuPage({ params, searchParams }: PageProps) {
  const { restaurantId } = await params;
  const { tableCode, tableId } = await searchParams;
  const initialMenu = await getFullMenu(restaurantId, tableCode || tableId);
  const restaurant = initialMenu.restaurant;

  const jsonLd = restaurant ? {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": restaurant.name,
    "image": restaurant.logoUrl,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": restaurant._originalData?.restaurant?.addressLine1,
      "addressLocality": restaurant._originalData?.restaurant?.city,
      "addressRegion": restaurant._originalData?.restaurant?.state,
      "postalCode": restaurant._originalData?.restaurant?.pincode,
      "addressCountry": "IN"
    },
    "telephone": restaurant._originalData?.restaurant?.phone,
    "url": `https://www.plater.live/r/${restaurantId}`,
    "menu": `https://www.plater.live/r/${restaurantId}`,
    "servesCuisine": "Indian", // Dynamic if available
    "priceRange": "₹₹"
  } : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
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