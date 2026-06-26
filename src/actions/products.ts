"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidateTag } from "next/cache";

const UpdateProductSchema = z.object({
  name: z.string().min(1, "Le nom est requis"),
  price: z.coerce.number().positive("Le prix doit être positif"),
  description: z.string().min(1, "La description est requise"),
});

export type ProductUpdateState = {
  error?: string;
  success?: boolean;
};

export async function updateProduct(
  id: number,
  _state: ProductUpdateState,
  formData: FormData
): Promise<ProductUpdateState> {
  const parsed = UpdateProductSchema.safeParse({
    name: formData.get("name"),
    price: formData.get("price"),
    description: formData.get("description"),
  });

  if (!parsed.success) {
    const message = parsed.error.issues.map((issue) => issue.message).join(", ");
    return { error: message };
  }

  try {
    await prisma.product.update({
      where: { id },
      data: parsed.data,
    });
    revalidateTag("products", "default");
    return { success: true };
  } catch {
    return { error: "Erreur lors de la mise à jour du produit." };
  }
}

export async function testError(
  _state: ProductUpdateState,
  _formData: FormData
): Promise<ProductUpdateState> {
  return { error: "Ceci est une erreur de test intentionnelle." };
}
