import { Suspense } from "react";
import { unstable_cache } from "next/cache";
import ProductCard from "@/catalog/components/ProductCard";
import SponsoredProducts from "@/catalog/components/SponsoredProducts";
import PrimesStats from "@/components/PrimesStats";
import { prisma } from "@/lib/prisma";
import type { Product } from "@/catalog/types/product";
import { getLocale } from "@/i18n/get-locale";
import { getDictionary, t } from "@/i18n/get-dictionary";

const getProducts = unstable_cache(
  () => prisma.product.findMany({ orderBy: { createdAt: "asc" } }),
  ["products"],
  { tags: ["products"] }
);

export default async function HomePage() {
  const locale = await getLocale();
  const dictionary = getDictionary(locale);
  const dbProducts = await getProducts();

  const products: Product[] = dbProducts.map((p) => ({
    id: String(p.id),
    slug: p.slug,
    name: p.name,
    price: p.price,
    image: p.image,
    description: p.description,
    specifications: {},
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        {t(dictionary, "common", "productsTitle")}
      </h1>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <Suspense
        fallback={
          <div className="mt-16 h-64 animate-pulse bg-gray-100 rounded-xl" />
        }
      >
        <SponsoredProducts />
      </Suspense>

      <PrimesStats />
    </div>
  );
}
