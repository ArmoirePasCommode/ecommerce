import SimilarProducts from "@/catalog/components/SimilarProducts";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function SimilarSlot({ params }: Props) {
  const { slug } = await params;
  return <SimilarProducts slug={slug} />;
}
