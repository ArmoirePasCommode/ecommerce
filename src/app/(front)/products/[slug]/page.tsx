import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import productsJson from "@/catalog/data/products.json";
import type { Product } from "@/catalog/types/product";
import AddToCartButton from "@/catalog/components/AddToCartButton";
import ProductTabsClient from "@/catalog/components/ProductTabsClient";
import SimilarProducts from "@/catalog/components/SimilarProducts";
import SponsoredProducts from "@/catalog/components/SponsoredProducts";
import { getLocale } from "@/i18n/get-locale";
import { getDictionary, t } from "@/i18n/get-dictionary";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const products = await prisma.product.findMany({ select: { slug: true } });
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.description,
    keywords: [product.name, product.slug, "ecommerce", "product"],
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: product.name,
      description: product.description,
      type: "website",
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const dbProduct = await prisma.product.findUnique({ where: { slug } });
  if (!dbProduct) notFound();

  const jsonProduct = (productsJson as unknown as Product[]).find(
    (p) => p.slug === slug
  );
  const specifications = jsonProduct?.specifications ?? {};
  const locale = await getLocale();
  const dictionary = getDictionary(locale);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div
          className="relative aspect-square rounded-xl overflow-hidden bg-gray-100"
          style={{ position: "relative" }}
        >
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
            <h1 className="text-3xl font-bold text-gray-900">
              {dbProduct.name}
            </h1>
            <p className="mt-2 text-2xl font-semibold text-gray-900">
              ${dbProduct.price.toFixed(2)}
            </p>
          </div>

          <ProductTabsClient
            description={dbProduct.description}
            specifications={specifications}
          />

          <AddToCartButton
            product={{
              id: String(dbProduct.id),
              slug: dbProduct.slug,
              name: dbProduct.name,
              price: dbProduct.price,
              image: dbProduct.image,
            }}
            label={t(dictionary, "common", "addToCart")}
            addedLabel={t(dictionary, "cart", "added")}
          />
        </div>
      </div>

      <Suspense fallback={<SimilarProductsSkeleton />}>
        <SimilarProducts slug={slug} />
      </Suspense>

      <Suspense
        fallback={
          <div className="mt-16 h-64 animate-pulse bg-gray-100 rounded-xl" />
        }
      >
        <SponsoredProducts />
      </Suspense>
    </div>
  );
}

function SimilarProductsSkeleton() {
  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Similar Products
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="rounded-xl bg-gray-100 animate-pulse h-64" />
        ))}
      </div>
    </section>
  );
}
