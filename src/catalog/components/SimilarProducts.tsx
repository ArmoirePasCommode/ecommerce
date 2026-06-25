"use cache";

import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import ProductCard from "@/catalog/components/ProductCard";
import type { Product } from "@/catalog/types/product";

// Simulate a slow data source to demonstrate streaming
const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

type SimilarProductsProps = {
  slug: string;
};

export default async function SimilarProducts({ slug }: SimilarProductsProps) {
  // Prisma is not auto-detected as a dynamic source — signal it explicitly
  await connection();
  await delay(2000);

  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) return null;

  const relations = await prisma.similarProduct.findMany({
    where: { productId: product.id },
    include: { similar: true },
  });

  if (relations.length === 0) return null;

  const similar: Product[] = relations.map(({ similar: p }) => ({
    id: String(p.id),
    slug: p.slug,
    name: p.name,
    price: p.price,
    image: p.image,
    description: p.description,
    specifications: {},
  }));

  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Similar Products
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {similar.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
