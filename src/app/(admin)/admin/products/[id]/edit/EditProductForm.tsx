"use client";

import { useActionState } from "react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { updateProduct, testError, type ProductUpdateState } from "@/actions/products";

type Props = {
  product: {
    id: number;
    name: string;
    price: number;
    description: string;
  };
};

export default function EditProductForm({ product }: Props) {
  const router = useRouter();
  const boundUpdate = updateProduct.bind(null, product.id);
  const [updateState, updateAction, isUpdating] = useActionState<ProductUpdateState, FormData>(
    boundUpdate,
    {}
  );
  const [errorState, errorAction, isTestingError] = useActionState<ProductUpdateState, FormData>(
    testError,
    {}
  );

  const activeError = updateState.error || errorState.error;

  useEffect(() => {
    if (updateState.success) {
      router.push("/admin/products");
    }
  }, [updateState.success, router]);

  return (
    <div className="space-y-8">
      <form action={updateAction} className="space-y-6 max-w-xl">
        {activeError && (
          <div className="rounded-md bg-red-50 p-4 border border-red-200">
            <p className="text-sm font-medium text-red-700">{activeError}</p>
          </div>
        )}

        {updateState.success && (
          <div className="rounded-md bg-green-50 p-4 border border-green-200">
            <p className="text-sm text-green-700">Produit mis à jour avec succès.</p>
          </div>
        )}

        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700"
          >
            Nom
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            defaultValue={product.name}
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label
            htmlFor="price"
            className="block text-sm font-medium text-gray-700"
          >
            Prix (€)
          </label>
          <input
            id="price"
            name="price"
            type="number"
            step="0.01"
            min="0"
            required
            defaultValue={product.price}
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-700"
          >
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            required
            defaultValue={product.description}
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={isUpdating}
            className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isUpdating ? "Enregistrement..." : "Enregistrer"}
          </button>
          <Link
            href="/admin/products"
            className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            Annuler
          </Link>
        </div>
      </form>

      <div className="max-w-xl border-t border-gray-200 pt-6">
        <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-3">
          Zone de test
        </p>
        <form action={errorAction}>
          <button
            type="submit"
            disabled={isTestingError}
            className="px-4 py-2 rounded-lg border border-red-300 text-red-600 text-sm font-medium hover:bg-red-50 transition-colors disabled:opacity-50"
          >
            {isTestingError ? "..." : "Tester une erreur"}
          </button>
        </form>
      </div>
    </div>
  );
}
