"use client";

import { useSearchParams } from "next/navigation";
import { MenuPageClient } from "./MenuPageClient";
import { Suspense } from "react";

function MenuWrapperInner({ restaurantId }: { restaurantId: string }) {
  const searchParams = useSearchParams();
  const tableId = searchParams.get("tableId") || undefined;

  return <MenuPageClient restaurantId={restaurantId} tableId={tableId} />;
}

export function MenuWrapper({ restaurantId }: { restaurantId: string }) {
  return (
    <Suspense fallback={<div className="flex justify-center items-center h-screen">Loading menu...</div>}>
      <MenuWrapperInner restaurantId={restaurantId} />
    </Suspense>
  );
}
