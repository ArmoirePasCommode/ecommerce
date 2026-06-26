import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import EditProductForm from "./EditProductForm";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditProductPage({ params }: Props) {
  const { id } = await params;
  const productId = Number(id);

  if (isNaN(productId)) notFound();

  const product = await prisma.product.findUnique({ where: { id: productId } });

  if (!product) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        Modifier : {product.name}
      </h1>
      <EditProductForm
        product={{
          id: product.id,
          name: product.name,
          price: product.price,
          description: product.description,
        }}
      />
    </div>
  );
}
