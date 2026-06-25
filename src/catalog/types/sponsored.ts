export type SponsoredProduct = {
  id: string;
  handle: string;
  title: string;
  description: string;
  imageUrl: string;
  price: string;
};

export type ProductsQueryResult = {
  products: {
    edges: Array<{
      node: {
        id: string;
        handle: string;
        title: string;
        description: string;
        images: {
          edges: Array<{
            node: { url: string };
          }>;
        };
        priceRange: {
          minVariantPrice: {
            amount: string;
          };
        };
      };
    }>;
  };
};
