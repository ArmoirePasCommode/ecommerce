"use client";

import { Suspense } from "react";
import ProductTabs from "@/catalog/components/ProductTabs";

type ProductTabsClientProps = {
  description: string;
  specifications: Record<string, string>;
};

export default function ProductTabsClient({
  description,
  specifications,
}: ProductTabsClientProps) {
  return (
    <Suspense
      fallback={
        <div className="h-32 animate-pulse bg-gray-100 rounded-lg" />
      }
    >
      <ProductTabs description={description} specifications={specifications} />
    </Suspense>
  );
}
