"use cache";

import Link from "next/link";
import Image from "next/image";
import { gql } from "@/lib/graphql";
import type { ProductsQueryResult, SponsoredProduct } from "@/catalog/types/sponsored";
import RefreshSponsored from "@/catalog/components/RefreshSponsored";

const SPONSORED_PRODUCTS_QUERY = `
  query SponsoredProducts($first: Int!) {
    products(first: $first) {
      edges {
        node {
          id
          handle
          title
          description
          images(first: 1) {
            edges {
              node {
                url
              }
            }
          }
          priceRange {
            minVariantPrice {
              amount
            }
          }
        }
      }
    }
  }
`;

async function fetchSponsoredProducts(): Promise<SponsoredProduct[]> {
  const data = await gql<ProductsQueryResult>(
    SPONSORED_PRODUCTS_QUERY,
    { first: 6 },
    { tags: ["sponsored"], revalidate: 3600 }
  );

  return data.products.edges.map(({ node }) => ({
    id: node.id,
    handle: node.handle,
    title: node.title,
    description: node.description,
    imageUrl: node.images.edges[0]?.node.url ?? "",
    price: node.priceRange.minVariantPrice.amount,
  }));
}

export default async function SponsoredProducts() {
  const products = await fetchSponsoredProducts();

  if (products.length === 0) return null;

  return (
    <section className="mt-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Sponsored Products
        </h2>
        <RefreshSponsored />
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/sponsored/${product.handle}`}
            className="group rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div
              className="relative aspect-square bg-gray-100"
              style={{ position: "relative" }}
            >
              {product.imageUrl && (
                <Image
                  src={product.imageUrl}
                  alt={product.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              )}
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 truncate">
                {product.title}
              </h3>
              <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                {product.description}
              </p>
              <p className="mt-2 font-medium text-gray-900">
                ${parseFloat(product.price).toFixed(2)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
