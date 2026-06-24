"use client";

import { useCart } from "@/catalog/context/CartContext";

type AddToCartButtonProps = {
  product: {
    id: string;
    slug: string;
    name: string;
    price: number;
    image: string;
  };
};

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem } = useCart();

  return (
    <button
      onClick={() => addItem(product)}
      className="w-full rounded-lg bg-gray-900 px-6 py-3 text-white font-medium hover:bg-gray-700 active:scale-95 transition-all"
    >
      Add to Cart
    </button>
  );
}
