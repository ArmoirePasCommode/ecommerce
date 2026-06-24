import ProductCard from "@/catalog/components/ProductCard";
import { prisma } from "@/lib/prisma";
import type { Product } from "@/catalog/types/product";

export default async function HomePage() {
  const dbProducts = await prisma.product.findMany({
    orderBy: { createdAt: "asc" },
  });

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
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Our Products</h1>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
