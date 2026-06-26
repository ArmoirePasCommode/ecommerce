import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import type { Product } from "@/catalog/types/product";
import PrefetchLink from "@/catalog/components/PrefetchLink";

type ProductCardProps = {
  product: Product;
};

export default async function ProductCard({ product }: ProductCardProps) {
  const cookieStore = await cookies();
  const abVariant = cookieStore.get("ab_variant")?.value;

  const href = `/products/${product.slug}`;
  const linkClassName =
    "group block rounded-xl border border-gray-200 bg-white overflow-hidden hover:shadow-md transition-shadow";

  const inner = (
    <>
      <div
        className="relative aspect-square overflow-hidden bg-gray-100"
        style={{ position: "relative" }}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <h2 className="text-sm font-medium text-gray-900 truncate">
          {product.name}
        </h2>
        <p className="mt-1 text-lg font-semibold text-gray-900">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </>
  );

  if (abVariant === "B") {
    return (
      <PrefetchLink href={href} className={linkClassName}>
        {inner}
      </PrefetchLink>
    );
  }

  return (
    <Link href={href} className={linkClassName}>
      {inner}
    </Link>
  );
}
