"use client";

import {
  fetchEvolutionChain,
  fetchPokemonSpecies,
  flattenChain,
  getId,
  imgUrl,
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

  const stages = flattenChain(chain.data.chain);
  return (
    <ul>
      <h1>Cadeia Evolutiva</h1>
      <div className="flex flex-row">
        {stages.map((s) => {
          const id = getId(s.url);
          return (
            <div className="mr-5">
              <li key={id}>
                <Link href={`/pokemon/${s.name}`} className="capitalize">
                  <img src={imgUrl(id)} alt={s.name} className="h-16" />
                  {s.name}
                </Link>
              </li>
            </div>
          );
        })}
      </div>
    </ul>
  );
}
