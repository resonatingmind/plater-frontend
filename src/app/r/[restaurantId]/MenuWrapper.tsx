"use client";

import { useSearchParams } from "next/navigation";
import { MenuPageClient } from "./MenuPageClient";
import { Suspense } from "react";
import MenuSkeleton from "@/components/menu/MenuSkeleton";

function MenuWrapperInner({ restaurantId, initialMenu }: { restaurantId: string, initialMenu: any }) {
  const searchParams = useSearchParams();
  const tableId = searchParams.get("tableCode") || searchParams.get("tableId") || undefined;

  return <MenuPageClient restaurantId={restaurantId} tableId={tableId} initialMenu={initialMenu} />;
}

export function MenuWrapper({ restaurantId, initialMenu }: { restaurantId: string, initialMenu: any }) {
  return (
    <Suspense fallback={<MenuSkeleton />}>
      <MenuWrapperInner restaurantId={restaurantId} initialMenu={initialMenu} />
    </Suspense>
  );
}
