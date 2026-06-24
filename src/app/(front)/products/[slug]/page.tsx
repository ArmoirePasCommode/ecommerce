import Image from "next/image";
import { notFound } from "next/navigation";
import products from "@/catalog/data/products.json";
import type { Product } from "@/catalog/types/product";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return (products as Product[]).map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = (products as Product[]).find((p) => p.slug === slug);

  if (!product) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
            <p className="mt-2 text-2xl font-semibold text-gray-900">
              ${product.price.toFixed(2)}
            </p>
          </div>

          <p className="text-gray-600 leading-relaxed">{product.description}</p>

          <button className="w-full rounded-lg bg-gray-900 px-6 py-3 text-white font-medium hover:bg-gray-700 transition-colors">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
