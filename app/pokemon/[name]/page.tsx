import { Suspense } from "react";
import PokemonDetail from "@/components/PokemonsDetails";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ name: string }>;
}): Promise<Metadata> {
  const { name } = await params;
  const title = name.charAt(0).toUpperCase() + name.slice(1);
  return { title };
}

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