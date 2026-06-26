export type SponsoredProduct = {
  id: string;
  handle: string;
  title: string;
  description: string;
  imageUrl: string;
  price: string;
};

type SponsoredProductNode = {
  id: string;
  handle: string;
  title: string;
  description: string;
  featuredImage: { url: string } | null;
  priceRange: {
    minVariantPrice: {
      amount: string;
    };
  };
};

export type ProductsQueryResult = {
  products: {
    nodes: SponsoredProductNode[];
  };
};

export type ProductByHandleQueryResult = {
  productByHandle: SponsoredProductNode | null;
};

function toSponsoredProduct(node: SponsoredProductNode): SponsoredProduct {
  return {
    id: node.id,
    handle: node.handle,
    title: node.title,
    description: node.description,
    imageUrl: node.featuredImage?.url ?? "",
    price: node.priceRange.minVariantPrice.amount,
  };
}

export function mapSponsoredProducts(
  data: ProductsQueryResult
): SponsoredProduct[] {
  return data.products.nodes.map(toSponsoredProduct);
}

export function mapSponsoredProduct(
  node: SponsoredProductNode | null
): SponsoredProduct | null {
  return node ? toSponsoredProduct(node) : null;
}
