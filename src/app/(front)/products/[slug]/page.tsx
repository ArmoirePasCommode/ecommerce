import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import productsJson from "@/catalog/data/products.json";
import type { Product } from "@/catalog/types/product";
import AddToCartButton from "@/catalog/components/AddToCartButton";
import ProductTabs from "@/catalog/components/ProductTabs";
import { Suspense } from "react";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tab?: string }>;
};

export async function generateStaticParams() {
  const products = await prisma.product.findMany({ select: { slug: true } });
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
  searchParams,
}: ProductPageProps) {
  const { slug } = await params;
  const { tab } = await searchParams;

  const dbProduct = await prisma.product.findUnique({ where: { slug } });
  if (!dbProduct) notFound();

  const jsonProduct = (productsJson as unknown as Product[]).find(
    (p) => p.slug === slug
  );
  const specifications = jsonProduct?.specifications ?? {};

  const activeTab =
    tab === "specifications" ? "specifications" : "description";

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-100" style={{ position: "relative" }}>
          <Image
            src={dbProduct.image}
            alt={dbProduct.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{dbProduct.name}</h1>
            <p className="mt-2 text-2xl font-semibold text-gray-900">
              ${dbProduct.price.toFixed(2)}
            </p>
          </div>

          <Suspense fallback={<div className="h-32 animate-pulse bg-gray-100 rounded-lg" />}>
            <ProductTabs
              activeTab={activeTab}
              description={dbProduct.description}
              specifications={specifications}
            />
          </Suspense>

          <AddToCartButton
            product={{
              id: String(dbProduct.id),
              slug: dbProduct.slug,
              name: dbProduct.name,
              price: dbProduct.price,
              image: dbProduct.image,
            }}
          />
        </div>
      </div>
    </div>
  );
}
