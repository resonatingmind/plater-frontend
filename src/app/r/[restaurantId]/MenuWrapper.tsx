"use client";

import { useSearchParams } from "next/navigation";
import { MenuPageClient } from "./MenuPageClient";
import { Suspense } from "react";

function MenuWrapperInner({ restaurantId, initialMenu }: { restaurantId: string, initialMenu: any }) {
  const searchParams = useSearchParams();
  const tableId = searchParams.get("tableCode") || searchParams.get("tableId") || undefined;

  return <MenuPageClient restaurantId={restaurantId} tableId={tableId} initialMenu={initialMenu} />;
}

export function MenuWrapper({ restaurantId, initialMenu }: { restaurantId: string, initialMenu: any }) {
  return (
    <Suspense fallback={<div className="flex justify-center items-center h-screen">Loading menu...</div>}>
      <MenuWrapperInner restaurantId={restaurantId} initialMenu={initialMenu} />
    </Suspense>
  );
}
