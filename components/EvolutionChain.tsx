"use client";

import {
  fetchEvolutionChain,
  fetchPokemonSpecies,
  flattenChain,
} from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

type Props = { id: number };

export default function EvolutionChain({ id }: Props) {
  const species = useQuery({
    queryKey: ["species", id],
    queryFn: () => fetchPokemonSpecies(id),
  });

  const chain = useQuery({
    queryKey: ["chain", species.data?.evolution_chain.url],
    queryFn: () => fetchEvolutionChain(species.data!.evolution_chain.url),
    enabled: !!species.data,
  });

  if (species.isPending || chain.isPending)
    return <p>Carregando evoluções...</p>;
  if (species.error || chain.error) return <p>Evoluções indisponíveis.</p>;

  const names = flattenChain(chain.data.chain);
    return (
  <ul>
    <h1>Cadeia Evolutiva</h1>
    {names.map((n) => (
      <li key={n}>
        <Link href={`/pokemon/${n}`} className="capitalize">
          {n}
        </Link>
      </li>
    ))}
  </ul>
  )
}
