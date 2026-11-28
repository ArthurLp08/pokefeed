import { Suspense } from "react";
import PokemonDetail from "@/components/PokemonsDetails";

async function Content({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  return <PokemonDetail name={name} />;
}

export default function PokemonPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  return (
    <Suspense fallback={<p className="p-6">Carregando...</p>}>
      <Content params={params} />
    </Suspense>
  );
}