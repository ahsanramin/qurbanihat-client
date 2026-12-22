import { AnimalDetails } from "@/components/details";
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <AnimalDetails id={Number(id)} />;
}
