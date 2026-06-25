import Image from "next/image";
import { notFound } from "next/navigation";
import { gql } from "@/lib/graphql";
import type { SponsoredProduct, ProductsQueryResult } from "@/catalog/types/sponsored";

type SponsoredProductPageProps = {
  params: Promise<{ handle: string }>;
};

const PRODUCT_BY_HANDLE_QUERY = `
  query ProductByHandle($handle: String!) {
    products(first: 1, query: $handle) {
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

async function fetchProductByHandle(
  handle: string
): Promise<SponsoredProduct | null> {
  try {
    const data = await gql<ProductsQueryResult>(PRODUCT_BY_HANDLE_QUERY, {
      handle,
    });
    const node = data.products.edges[0]?.node;
    if (!node) return null;
    return {
      id: node.id,
      handle: node.handle,
      title: node.title,
      description: node.description,
      imageUrl: node.images.edges[0]?.node.url ?? "",
      price: node.priceRange.minVariantPrice.amount,
    };
  } catch {
    return null;
  }
}

export default async function SponsoredProductPage({
  params,
}: SponsoredProductPageProps) {
  const { handle } = await params;
  const product = await fetchProductByHandle(handle);

  if (!product) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-4 text-xs font-semibold uppercase tracking-wider text-amber-600">
        Sponsored
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div
          className="relative aspect-square rounded-xl overflow-hidden bg-gray-100"
          style={{ position: "relative" }}
        >
          {product.imageUrl && (
            <Image
              src={product.imageUrl}
              alt={product.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          )}
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>
            <p className="mt-2 text-2xl font-semibold text-gray-900">
              ${parseFloat(product.price).toFixed(2)}
            </p>
          </div>

          <p className="text-gray-600 leading-relaxed">{product.description}</p>

          <div className="rounded-lg bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-800">
            This is a sponsored product — purchase not available through this
            store.
          </div>
        </div>
      </div>
    </div>
  );
}
