"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type AddToCartButtonProps = {
  product: {
    id: string;
    slug: string;
    name: string;
    price: number;
    image: string;
  };
  label: string;
  addedLabel: string;
};

export default function AddToCartButton({
  product,
  label,
  addedLabel,
}: AddToCartButtonProps) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "added">("idle");

  async function handleAddToCart() {
    setStatus("loading");
    try {
      await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });
      setStatus("added");
      router.refresh();
      window.setTimeout(() => setStatus("idle"), 1500);
    } catch {
      setStatus("idle");
    }
  }

  const buttonLabel =
    status === "loading" ? "…" : status === "added" ? addedLabel : label;

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      disabled={status === "loading"}
      className={`w-full rounded-lg px-6 py-3 font-medium transition-all active:scale-95 disabled:opacity-70 ${
        status === "added"
          ? "bg-green-600 text-white hover:bg-green-600"
          : "bg-gray-900 text-white hover:bg-gray-700"
      }`}
    >
      {buttonLabel}
    </button>
  );
}
