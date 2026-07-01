"use client";

import { useRouter } from "next/navigation";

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
  const router = useRouter();

  async function handleAddToCart() {
    debugger;
    await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    router.refresh();
  }

  return (
    <button
      onClick={handleAddToCart}
      className="w-full rounded-lg bg-gray-900 px-6 py-3 text-white font-medium hover:bg-gray-700 active:scale-95 transition-all"
    >
      Add to Cart
    </button>
  );
}
