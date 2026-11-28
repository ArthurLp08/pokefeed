"use client";

import { fetchPokemonType, getId, imgUrl } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import PokemonGridSkeleton from "./PokemonGridSkeleton";

export default function TypeList({ type }: { type: string }) {
    const { data, status, error } = useQuery({
        queryKey: ["type", type],
        queryFn: () => fetchPokemonType(type),
    });

    if (status === "pending") return <PokemonGridSkeleton/>;
    if (status === "error") return <p>Erro: {error.message}</p>;

    const pokemons = data.pokemon.map((p) => p.pokemon);

    return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {pokemons.map((p) => {
        const id = getId(p.url);
        return (
          <Link
            key={id}
            href={`/pokemon/${p.name}`}
            className="rounded-xl border p-4 text-center hover:shadow-lg"
          >
            <img
              src={imgUrl(id)}
              alt={p.name}
              loading="lazy"
              className="mx-auto h-28"
            />
            <p className="capitalize font-semibold">#{id} {p.name}</p>
          </Link>
        );
      })}
    </div>
  );
}